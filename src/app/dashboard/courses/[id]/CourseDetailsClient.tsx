"use client"

import { useRouter } from "next/navigation"
import { useAccessibility } from "@/context/AccessibilityContext"
import { Progress } from "@/components/ui/progress"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CheckCircle2, PlayCircle, BookOpen } from "lucide-react"
import Link from "next/link"
import { cn } from "@/lib/utils"

type LessonInfo = {
    id: string
    title: string
    duration: string
    completed: boolean
}

type ModuleInfo = {
    id: string
    title: string
    lessons: LessonInfo[]
}

type CourseDetails = {
    id: string
    title: string
    description: string
    tags: string[]
    progress: number
    modules: ModuleInfo[]
}

export function CourseDetailsClient({ course }: { course: CourseDetails }) {
    const router = useRouter()
    const { highContrast, largeText, simplifiedMode } = useAccessibility()

    return (
        <div className="p-8 max-w-6xl mx-auto space-y-8 animate-in slide-in-from-bottom-4 duration-500">
            {/* Header / Hero Area */}
            <div className={cn(
                "p-8 rounded-3xl relative overflow-hidden",
                highContrast
                    ? "bg-black border-2 border-white"
                    : "bg-gradient-to-r from-blue-600/90 to-indigo-700/90 shadow-2xl text-white"
            )}>
                <div className="relative z-10 max-w-2xl space-y-4">
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => router.push('/dashboard/courses')}
                        className="border-white/20 text-white hover:bg-white/20 hover:text-white bg-transparent"
                    >
                        &larr; Back to Courses
                    </Button>
                    <h1 className={cn("font-extrabold tracking-tight", largeText ? "text-5xl" : "text-4xl")}>
                        {course.title}
                    </h1>
                    {!simplifiedMode && (
                        <p className={largeText ? "text-xl text-blue-100" : "text-lg text-blue-100"}>
                            {course.description}
                        </p>
                    )}

                    <div className="pt-4 flex items-center gap-6">
                        <div className="space-y-2 flex-1 max-w-sm">
                            <div className="flex justify-between text-sm font-semibold text-blue-100">
                                <span>Course Progress</span>
                                <span>{course.progress}%</span>
                            </div>
                            <Progress value={course.progress} className="h-3 bg-blue-950/50 outline outline-1 outline-white/20" />
                        </div>
                    </div>
                </div>

                {!highContrast && !simplifiedMode && (
                    <div className="absolute right-0 top-0 opacity-10 pointer-events-none transform translate-x-1/4 -translate-y-1/4 scale-150">
                        <BookOpen className="w-96 h-96" />
                    </div>
                )}
            </div>

            {/* Modules List */}
            <div className="grid gap-8 lg:grid-cols-3">
                <div className="lg:col-span-2 space-y-6">
                    <h2 className={cn("font-bold tracking-tight", largeText ? "text-3xl" : "text-2xl")}>
                        Syllabus & Modules
                    </h2>

                    {course.modules.length === 0 && (
                        <p className="text-muted-foreground">No modules available for this course yet.</p>
                    )}

                    {course.modules.map((module) => (
                        <Card key={module.id} className={cn(
                            highContrast && "bg-black border-2 border-white text-white",
                            "transition-all"
                        )}
                        >
                            <CardHeader className="pb-4">
                                <CardTitle className={largeText ? "text-2xl" : "text-xl"}>{module.title}</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-3">
                                {module.lessons.map((lesson) => (
                                    <Link
                                        key={lesson.id}
                                        href={`/dashboard/courses/${course.id}/lessons/${lesson.id}`}
                                        className={cn(
                                            "flex items-center justify-between p-4 rounded-xl border transition-colors group focus:outline focus:outline-2 focus:outline-blue-500",
                                            lesson.completed && !highContrast ? "bg-green-50/50 border-green-200 dark:bg-green-950/30" : "hover:bg-slate-50 dark:hover:bg-slate-800/50",
                                            highContrast && "hover:bg-neutral-800 text-white"
                                        )}
                                    >
                                        <div className="flex items-center gap-4">
                                            {lesson.completed ? (
                                                <CheckCircle2 className="w-6 h-6 text-green-600 dark:text-green-400" />
                                            ) : (
                                                <PlayCircle className="w-6 h-6 text-blue-500 opacity-60 group-hover:opacity-100 transition-opacity" />
                                            )}
                                            <span className={cn(
                                                "font-medium",
                                                largeText ? "text-lg" : "text-base",
                                                lesson.completed && "text-slate-600 dark:text-slate-400 line-through decoration-slate-300"
                                            )}>
                                                {lesson.title}
                                            </span>
                                        </div>
                                        <span className="text-sm font-semibold text-muted-foreground mr-2">
                                            {lesson.duration}
                                        </span>
                                    </Link>
                                ))}
                            </CardContent>
                        </Card>
                    ))}
                </div>

                {/* Sidebar Info */}
                <div className="space-y-6">
                    <Card className={highContrast ? "bg-black border-2 border-white text-white" : ""}>
                        <CardHeader>
                            <CardTitle>Course Information</CardTitle>
                            <CardDescription className={highContrast ? "text-slate-300" : ""}>Details about this certification</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div>
                                <div className="text-sm text-muted-foreground font-semibold uppercase tracking-wider mb-1">Instructor</div>
                                <div className="font-medium text-lg flex items-center gap-2">Prof. Johnathan Doe</div>
                            </div>
                            <hr className={highContrast ? "border-white/20" : ""} />
                            <div>
                                <div className="text-sm text-muted-foreground font-semibold uppercase tracking-wider mb-1">Total Effort</div>
                                <div className="font-medium text-lg">{course.modules.length} Modules</div>
                            </div>
                            <hr className={highContrast ? "border-white/20" : ""} />
                            <div>
                                <div className="text-sm text-muted-foreground font-semibold uppercase tracking-wider mb-1">Accessibility Support</div>
                                <div className="flex flex-wrap gap-2 mt-2">
                                    <span className="px-2.5 py-1 bg-green-100 text-green-800 dark:bg-green-900 rounded-md text-xs font-bold">ASL Video</span>
                                    <span className="px-2.5 py-1 bg-purple-100 text-purple-800 dark:bg-purple-900 rounded-md text-xs font-bold">Closed Captions</span>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}
