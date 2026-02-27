"use client"

import { useAccessibility } from "@/context/AccessibilityContext"
import { Switch } from "@/components/ui/switch"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Eye, Type, SplitSquareVertical, MessageSquare } from "lucide-react"

export function AccessibilitySettingsPanel() {
    const {
        highContrast, toggleHighContrast,
        largeText, toggleLargeText,
        simplifiedMode, toggleSimplifiedMode,
        voiceGuidanceEnabled, toggleVoiceGuidance
    } = useAccessibility()

    return (
        <Card className="w-full shadow-sm">
            <CardHeader>
                <CardTitle className="text-xl">Display & Accessibility</CardTitle>
                <CardDescription>Customize how the platform looks and feels to suit your needs.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">

                {/* High Contrast */}
                <div className="flex items-center justify-between space-x-2">
                    <div className="flex flex-col space-y-1">
                        <Label htmlFor="high-contrast" className="text-base font-semibold flex items-center gap-2">
                            <Eye className="w-4 h-4" />
                            High Contrast Mode
                        </Label>
                        <span className="text-sm text-muted-foreground">Increases visual contrast by applying a sharp dark theme.</span>
                    </div>
                    <Switch
                        id="high-contrast"
                        checked={highContrast}
                        onCheckedChange={toggleHighContrast}
                    />
                </div>

                {/* Large Text */}
                <div className="flex items-center justify-between space-x-2">
                    <div className="flex flex-col space-y-1">
                        <Label htmlFor="large-text" className="text-base font-semibold flex items-center gap-2">
                            <Type className="w-4 h-4" />
                            Large Text
                        </Label>
                        <span className="text-sm text-muted-foreground">Scales up all text sizes automatically.</span>
                    </div>
                    <Switch
                        id="large-text"
                        checked={largeText}
                        onCheckedChange={toggleLargeText}
                    />
                </div>

                {/* Simplified Mode */}
                <div className="flex items-center justify-between space-x-2">
                    <div className="flex flex-col space-y-1">
                        <Label htmlFor="simplified-mode" className="text-base font-semibold flex items-center gap-2">
                            <SplitSquareVertical className="w-4 h-4" />
                            Simplified Interface
                        </Label>
                        <span className="text-sm text-muted-foreground">Removes non-essential UI elements and animations.</span>
                    </div>
                    <Switch
                        id="simplified-mode"
                        checked={simplifiedMode}
                        onCheckedChange={toggleSimplifiedMode}
                    />
                </div>

                {/* Voice Guidance */}
                <div className="flex items-center justify-between space-x-2">
                    <div className="flex flex-col space-y-1">
                        <Label htmlFor="voice-guidance" className="text-base font-semibold flex items-center gap-2">
                            <MessageSquare className="w-4 h-4" />
                            Voice Guidance
                        </Label>
                        <span className="text-sm text-muted-foreground">Enables spoken feedback and text-to-speech features.</span>
                    </div>
                    <Switch
                        id="voice-guidance"
                        checked={voiceGuidanceEnabled}
                        onCheckedChange={toggleVoiceGuidance}
                    />
                </div>
            </CardContent>
        </Card>
    )
}
