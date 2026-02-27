import { getCourseWithProgress } from "@/app/actions/course"
import { CourseDetailsClient } from "./CourseDetailsClient"
import { redirect } from "next/navigation"

export const metadata = {
    title: "Course Details - Platform",
}

export default async function CoursePage({ params }: { params: Promise<{ id: string }> }) {
    try {
        const { id } = await params
        const course = await getCourseWithProgress(id)
        return <CourseDetailsClient course={course} />
    } catch (error) {
        console.error("Error loading course:", error)
        redirect("/dashboard/courses")
    }
}
