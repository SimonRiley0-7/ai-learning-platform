import { getCourses, seedMockCourses } from "@/app/actions/course"
import { CourseListClient } from "./CourseListClient"
import { redirect } from "next/navigation"

export const metadata = {
    title: "My Courses - Platform",
}

export default async function CoursesPage() {
    try {
        await seedMockCourses() // Make sure we have mock data
        const courses = await getCourses()
        return <CourseListClient courses={courses} />
    } catch (error) {
        console.error("Error loading courses:", error)
        redirect("/login")
    }
}
