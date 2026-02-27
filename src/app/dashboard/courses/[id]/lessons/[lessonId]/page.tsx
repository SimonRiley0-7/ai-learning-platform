import { getLesson } from "@/app/actions/course"
import { LessonViewerClient } from "./LessonViewerClient"
import { redirect } from "next/navigation"

export const metadata = {
    title: "Lesson Viewer - Platform",
}

export default async function LessonPage({ params }: { params: Promise<{ id: string, lessonId: string }> }) {
    try {
        const { id, lessonId } = await params
        const lesson = await getLesson(lessonId)

        // Ensure the lesson actually belongs to the course
        if (lesson.module.courseId !== id) {
            throw new Error("Lesson does not belong to this course")
        }

        return <LessonViewerClient lesson={lesson} courseId={id} />
    } catch (error) {
        console.error("Error loading lesson:", error)
        redirect("/dashboard/courses")
    }
}
