"use server"

import { prisma } from "@/lib/prisma"
import { auth } from "@/auth"

// For Instructors to fetch their created assessments
export async function getInstructorAssessments() {
    const session = await auth()
    if (!session?.user?.id || session.user.role !== 'INSTRUCTOR') throw new Error("Unauthorized")

    return await prisma.assessment.findMany({
        where: {
            instructorId: session.user.id
        },
        include: {
            _count: {
                select: { questions: true, attempts: true }
            }
        },
        orderBy: { createdAt: 'desc' }
    })
}

// For Candidates to list available assessments
export async function getAvailableAssessments() {
    const session = await auth()
    if (!session?.user?.id) throw new Error("Unauthorized")

    // Normally you'd filter this by enrollment or something, but we'll return all
    const assessments = await prisma.assessment.findMany({
        include: {
            _count: { select: { questions: true } }
        },
        orderBy: { createdAt: 'desc' }
    })

    return assessments.map(a => ({
        ...a,
        subject: "General",
        duration: a.durationMinutes
    }));
}

// For taking an assessment
export async function getAssessmentWithQuestions(assessmentId: string) {
    if (assessmentId === "demo-assessment") {
        return {
            id: "demo-assessment",
            title: "Full Stack Web Development Assessment",
            description: "This assessment evaluates your knowledge and skills in modern web development, including frontend and backend technologies.",
            passingScore: 70,
            duration: 60,
            durationMinutes: 60,
            questions: [
                { id: "q1", prompt: "What is the capital of France?", type: "MCQ", difficulty: "EASY", points: 10, options: ["London", "Berlin", "Paris", "Madrid"], correctAnswer: "Paris" },
                { id: "q2", prompt: "Explain the concept of artificial intelligence and its impact on modern society.", type: "DESCRIPTIVE", difficulty: "MEDIUM", points: 20 },
                { id: "q3", prompt: "Design a simple algorithm to find the largest number in an array.", type: "PRACTICAL", difficulty: "MEDIUM", points: 15 }
            ],
            subject: "Web Development",
            isAdaptive: true,
            accessibilityFeatures: ["SCREEN_READER", "TEXT_TO_SPEECH", "VOICE_TO_TEXT", "HIGH_CONTRAST", "LARGE_TEXT", "KEYBOARD_NAVIGATION"]
        }
    }

    const session = await auth()
    if (!session?.user?.id) throw new Error("Unauthorized")

    const assessment = await prisma.assessment.findUnique({
        where: { id: assessmentId },
        include: {
            questions: true // Fetch questions so we can render them
        }
    })

    if (assessment) {
        return {
            ...assessment,
            subject: "General",
            isAdaptive: true,
            accessibilityFeatures: [],
            duration: assessment.durationMinutes
        }
    }
    return null;
}
