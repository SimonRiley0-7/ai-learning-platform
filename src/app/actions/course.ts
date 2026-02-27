"use server"

import { auth } from "@/auth"
import { prisma } from "@/lib/prisma"
import { revalidatePath } from "next/cache"

// 1. Fetch All Courses (with user progress)
export async function getCourses() {
    const session = await auth()
    if (!session?.user) throw new Error("Unauthorized")

    const userId = session.user.id

    const courses = await prisma.course.findMany({
        include: {
            modules: {
                include: {
                    lessons: true
                }
            },
            progress: {
                where: { userId }
            }
        },
        orderBy: { createdAt: "desc" }
    })

    return courses.map(course => {
        const totalLessons = course.modules.reduce((acc, m) => acc + m.lessons.length, 0)
        let completedLessons = 0
        let progressPercent = 0

        const userProgress = course.progress[0]
        if (userProgress) {
            progressPercent = userProgress.progress
        }

        return {
            id: course.id,
            title: course.title,
            description: course.description,
            tags: course.tags,
            progress: progressPercent,
            totalLessons,
            completedLessons: Math.round((progressPercent / 100) * totalLessons), // Appoximate for UI
        }
    })
}

// 2. Fetch Single Course Details
export async function getCourseWithProgress(courseId: string) {
    const session = await auth()
    if (!session?.user) throw new Error("Unauthorized")

    const userId = session.user.id

    const course = await prisma.course.findUnique({
        where: { id: courseId },
        include: {
            modules: {
                orderBy: { order: 'asc' },
                include: {
                    lessons: {
                        orderBy: { order: 'asc' },
                        include: {
                            progress: {
                                where: { userId }
                            }
                        }
                    }
                }
            },
            progress: {
                where: { userId }
            }
        }
    })

    if (!course) throw new Error("Course not found")

    // Map the lessons so frontend knows which are completed
    const mappedModules = course.modules.map(module => ({
        id: module.id,
        title: module.title,
        lessons: module.lessons.map(lesson => ({
            id: lesson.id,
            title: lesson.title,
            duration: lesson.duration,
            completed: lesson.progress[0]?.completed || false
        }))
    }))

    const totalLessons = mappedModules.reduce((acc, m) => acc + m.lessons.length, 0)
    const completedLessons = mappedModules.reduce((acc, m) => acc + m.lessons.filter(l => l.completed).length, 0)
    const exactProgress = totalLessons === 0 ? 0 : Math.round((completedLessons / totalLessons) * 100)

    return {
        id: course.id,
        title: course.title,
        description: course.description,
        tags: course.tags,
        progress: exactProgress,
        modules: mappedModules,
    }
}

// 3. Fetch Single Lesson Content
export async function getLesson(lessonId: string) {
    const session = await auth()
    if (!session?.user) throw new Error("Unauthorized")

    const lesson = await prisma.lesson.findUnique({
        where: { id: lessonId },
        include: {
            module: {
                include: {
                    course: true
                }
            }
        }
    })

    if (!lesson) throw new Error("Lesson not found")
    return lesson
}

// 4. Mark Lesson Complete
export async function markLessonComplete(lessonId: string, courseId: string) {
    const session = await auth()
    if (!session?.user) throw new Error("Unauthorized")

    const userId = session.user.id

    // Update or create lesson progress
    await prisma.lessonProgress.upsert({
        where: { userId_lessonId: { userId, lessonId } },
        update: { completed: true },
        create: { userId, lessonId, completed: true }
    })

    // Recalculate course progress
    const courseModules = await prisma.module.findMany({
        where: { courseId },
        include: { lessons: true }
    })

    const allLessonIds = courseModules.flatMap(m => m.lessons.map(l => l.id))
    const totalLessons = allLessonIds.length

    const completedCount = await prisma.lessonProgress.count({
        where: {
            userId,
            lessonId: { in: allLessonIds },
            completed: true
        }
    })

    const progressPercentage = totalLessons === 0 ? 0 : Math.round((completedCount / totalLessons) * 100)

    await prisma.courseProgress.upsert({
        where: { userId_courseId: { userId, courseId } },
        update: { progress: progressPercentage },
        create: { userId, courseId, progress: progressPercentage }
    })

    revalidatePath(`/dashboard/courses/${courseId}`)
    revalidatePath(`/dashboard/courses`)

    return progressPercentage
}

// 5. Seed Mock Data (For quick testing)
export async function seedMockCourses() {
    const c = await prisma.course.findFirst()
    if (c) return "Already seeded"

    const course1 = await prisma.course.create({
        data: {
            title: "Introduction to Web Development",
            description: "Learn the basics of HTML, CSS, and modern web accessibility.",
            tags: ["Beginner", "Frontend"],
            modules: {
                create: [
                    {
                        title: "Module 1: The Basics",
                        order: 1,
                        lessons: {
                            create: [
                                {
                                    title: "Introduction to HTML",
                                    duration: "10 min",
                                    order: 1,
                                    content: "<p>Semantic HTML introduces meaning...</p>"
                                },
                                {
                                    title: "Structure & Semantics",
                                    duration: "15 min",
                                    order: 2,
                                    content: "<p>Headings and paragraphs...</p>"
                                }
                            ]
                        }
                    },
                    {
                        title: "Module 2: Styling and Layout",
                        order: 2,
                        lessons: {
                            create: [
                                {
                                    title: "CSS Fundamentals",
                                    duration: "25 min",
                                    order: 1,
                                    content: "<p>Colors and fonts...</p>"
                                },
                                {
                                    title: "Flexbox and Grid",
                                    duration: "30 min",
                                    order: 2,
                                    content: "<p>Layouts made easy.</p>"
                                }
                            ]
                        }
                    }
                ]
            }
        }
    })

    return `Seeded course ${course1.id}`
}
