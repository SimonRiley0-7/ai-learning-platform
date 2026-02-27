"use client"

import { useRouter } from "next/navigation"
import { useState } from "react"
import { useAccessibility } from "@/context/AccessibilityContext"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { BrainCircuit, Languages, PlayCircle, CheckCircle2 } from "lucide-react"
import { cn } from "@/lib/utils"
import { markLessonComplete } from "@/app/actions/course"

type LessonDetail = {
    id: string
    title: string
    content: string
    duration: string
    module: {
        title: string
        courseId: string
    }
}

export function LessonViewerClient({ lesson, courseId }: { lesson: LessonDetail, courseId: string }) {
    const router = useRouter()
    const { highContrast, largeText, simplifiedMode, voiceGuidanceEnabled } = useAccessibility()

    // Mock simulation state
    const [isSimplifying, setIsSimplifying] = useState(false)
    const [simplified, setSimplified] = useState(false)
    const [isPlaying, setIsPlaying] = useState(false)
    const [isSubmitting, setIsSubmitting] = useState(false)

    const handleSimplifyContent = () => {
        setIsSimplifying(true)
        if (voiceGuidanceEnabled && typeof window !== 'undefined') {
            const u = new SpeechSynthesisUtterance("Simplifying lesson content using AI.")
            window.speechSynthesis.speak(u)
        }
        setTimeout(() => {
            setSimplified(true)
            setIsSimplifying(false)
            if (voiceGuidanceEnabled && typeof window !== 'undefined') {
                const u2 = new SpeechSynthesisUtterance("Content simplified successfully.")
                window.speechSynthesis.speak(u2)
            }
        }, 1500)
    }

    const handleComplete = async () => {
        setIsSubmitting(true)
        try {
            await markLessonComplete(lesson.id, courseId)
            router.push(`/dashboard/courses/${courseId}`)
        } catch (error) {
            console.error("Failed to mark complete:", error)
        } finally {
            setIsSubmitting(false)
        }
    }

    return (
        <div className="flex flex-col h-full bg-slate-50/50 dark:bg-slate-950/20 data-[hc=true]:bg-black" data-hc={highContrast}>
            {/* Top Toolbar */}
            <header className={cn(
                "sticky top-0 z-10 flex items-center justify-between px-6 py-4 border-b backdrop-blur-md",
                highContrast
                    ? "bg-black border-white text-white"
                    : "bg-white/80 dark:bg-slate-900/80 border-slate-200 shadow-sm"
            )}>
                <div className="flex items-center gap-4">
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={() => router.push(`/dashboard/courses/${courseId}`)}
                        className={highContrast ? "border-white hover:bg-neutral-800" : ""}
                    >
                        &larr; Exit
                    </Button>
                    <span className={cn("font-semibold truncate max-w-[200px] sm:max-w-md", largeText ? "text-xl" : "text-sm text-muted-foreground")}>
                        {lesson.module.title}
                    </span>
                </div>
            </header>

            {/* Main Content Area */}
            <main className="flex-1 overflow-y-auto w-full p-4 sm:p-8 max-w-5xl mx-auto space-y-8 pb-32">

                {/* AI & Accessibility Action Bar */}
                <div className="flex flex-wrap items-center gap-3">
                    <Button
                        disabled={isSimplifying || simplified}
                        onClick={handleSimplifyContent}
                        className={cn(
                            "gap-2 font-bold shadow-md hover:-translate-y-0.5 transition-all focus:outline focus:outline-4 focus:outline-purple-500",
                            highContrast ? "bg-white text-black hover:bg-neutral-200" : "bg-gradient-to-r from-purple-600 to-indigo-600 text-white hover:shadow-lg"
                        )}
                    >
                        {isSimplifying ? (
                            <span className="animate-pulse">Analyzing...</span>
                        ) : simplified ? (
                            <><CheckCircle2 className="w-5 h-5" /> Simplified</>
                        ) : (
                            <><BrainCircuit className="w-5 h-5 animate-pulse text-purple-200" /> Simplify Lesson (AI)</>
                        )}
                    </Button>

                    {!simplifiedMode && (
                        <Button
                            variant="outline"
                            className={cn("gap-2 font-bold", highContrast && "border-white text-white")}
                            disabled
                        >
                            <Languages className="w-5 h-5 text-blue-500" />
                            Translate Sign Language
                        </Button>
                    )}
                </div>

                {/* Content Block */}
                <Card className={cn("overflow-hidden border-2", highContrast && "bg-black border-white text-white")}>
                    <div className="aspect-video relative bg-slate-900 flex items-center justify-center group cursor-pointer border-b-2 [.high-contrast_&]:border-white">
                        {!isPlaying ? (
                            <Button
                                size="lg"
                                className="rounded-full w-20 h-20 bg-blue-600/90 hover:bg-blue-500 hover:scale-110 transition-transform shadow-2xl glass"
                                onClick={() => setIsPlaying(true)}
                            >
                                <PlayCircle className="w-12 h-12 text-white fill-white/20" />
                            </Button>
                        ) : (
                            <div className="absolute inset-0 flex items-center justify-center bg-black/80 text-white font-mono animate-pulse">
                                [Video Playing... 02:14 / {lesson.duration}]
                            </div>
                        )}
                        {!isPlaying && <span className="absolute bottom-4 left-4 font-bold text-white bg-black/60 px-3 py-1 rounded backdrop-blur-md">{lesson.duration}</span>}
                    </div>

                    <CardContent className="p-8 prose dark:prose-invert max-w-none">
                        <h1 className={cn("font-extrabold mb-6", largeText ? "text-5xl" : "text-4xl")}>
                            {simplified ? "Core Principles (Simplified)" : lesson.title}
                        </h1>

                        <div className={cn("space-y-6 leading-relaxed", largeText ? "text-2xl" : "text-lg")}>
                            {simplified ? (
                                <>
                                    <p className="p-6 bg-purple-50 dark:bg-purple-900/20 border-l-8 border-purple-500 rounded-r-2xl font-medium text-slate-800 dark:text-slate-200 [.high-contrast_&]:bg-transparent [.high-contrast_&]:text-white">
                                        <strong>AI Summary:</strong> This lesson covers the fundamentals of building for the web. Remember to use the correct HTML tags, structure your layouts logically, and always think about users with disabilities.
                                    </p>
                                    <ul className="list-disc pl-8 space-y-4">
                                        <li>Focus on accessibility first.</li>
                                        <li>Code structure matters.</li>
                                        <li>Always validate your markup.</li>
                                    </ul>
                                </>
                            ) : (
                                <div dangerouslySetInnerHTML={{ __html: lesson.content }} />
                            )}
                        </div>
                    </CardContent>
                </Card>

                {/* Footer Actions */}
                <div className="flex items-center gap-4 justify-between pt-8 border-t-2 border-dashed border-slate-300 dark:border-slate-700 [.high-contrast_&]:border-white">
                    <Button
                        variant="secondary"
                        size="lg"
                        className={cn("font-bold", largeText && "text-xl h-14", highContrast && "bg-black border-2 border-white text-white hover:bg-neutral-800")}
                    >
                        Previous Lesson
                    </Button>
                    <Button
                        size="lg"
                        disabled={isSubmitting}
                        className={cn(
                            "font-extra-bold bg-green-600 hover:bg-green-700 text-white px-8 shadow-lg hover:-translate-y-1 transition-transform",
                            largeText && "text-xl h-14",
                            highContrast && "bg-white text-black hover:bg-neutral-200 border-none"
                        )}
                        onClick={handleComplete}
                    >
                        {isSubmitting ? "Saving..." : "Mark Complete & Next"}
                    </Button>
                </div>
            </main>
        </div>
    )
}
