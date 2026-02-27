"use client"

import Link from "next/link"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"
import { useAccessibility } from "@/context/AccessibilityContext"
import { cn } from "@/lib/utils"

type CourseInfo = {
    id: string
    title: string
    description: string
    tags: string[]
    progress: number
    totalLessons: number
    completedLessons: number
}

export function CourseListClient({ courses }: { courses: CourseInfo[] }) {
    const { highContrast, largeText } = useAccessibility()

    return (
        <div className="p-8 max-w-7xl mx-auto space-y-8 animate-in fade-in duration-500">
            <div>
                <h1 className={cn("font-bold tracking-tight", largeText ? "text-4xl" : "text-3xl")}>
                    My Learning
                </h1>
                <p className={cn("mt-2", largeText ? "text-lg text-slate-400" : "text-muted-foreground", highContrast && "text-white")}>
                    Pick up where you left off or explore new topics.
                </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {courses.map((course) => (
                    <Card
                        key={course.id}
                        className={cn(
                            "flex flex-col transition-all duration-300 hover:-translate-y-1 hover:shadow-xl",
                            highContrast
                                ? "bg-black border-2 border-white"
                                : "bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-white/20 shadow-lg"
                        )}
                    >
                        <CardHeader>
                            <div className="flex justify-between items-start mb-2">
                                <div className="space-x-2">
                                    {course.tags.map(tag => (
                                        <span key={tag} className={cn(
                                            "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold",
                                            highContrast ? "bg-white text-black" : "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300"
                                        )}>
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                            <CardTitle className={largeText ? "text-2xl" : "text-xl"}>{course.title}</CardTitle>
                            <CardDescription className={highContrast ? "text-slate-300" : ""}>{course.description}</CardDescription>
                        </CardHeader>

                        <CardContent className="flex-1 mt-auto">
                            <div className="space-y-2">
                                <div className="flex justify-between text-sm font-medium">
                                    <span>{course.progress === 100 ? "Completed" : "In Progress"}</span>
                                    <span>{course.progress}%</span>
                                </div>
                                <Progress value={course.progress} className={cn("h-2", highContrast && "border border-white")} />
                                <p className="text-xs text-muted-foreground pt-1 [.high-contrast_&]:text-slate-400">
                                    {course.completedLessons} of {course.totalLessons} lessons completed
                                </p>
                            </div>
                        </CardContent>

                        <CardFooter>
                            <Link href={`/dashboard/courses/${course.id}`} className="w-full">
                                <Button className="w-full font-bold">
                                    {course.progress === 0 ? "Start Course" : course.progress === 100 ? "Review Material" : "Continue Learning"}
                                </Button>
                            </Link>
                        </CardFooter>
                    </Card>
                ))}
            </div>
        </div>
    )
}
