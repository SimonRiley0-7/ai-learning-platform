"use client"

import { Menu, LogOut, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useAccessibility } from "@/context/AccessibilityContext"
import { cn } from "@/lib/utils"
// import { signOut } from "next-auth/react" // Client component, so we must use next-auth/react

export function Topbar({
    onMenuClick,
    userEmail
}: {
    onMenuClick: () => void
    userEmail?: string | null
}) {
    const { highContrast } = useAccessibility()

    return (
        <header
            className={cn(
                "sticky top-0 z-30 flex h-16 w-full items-center justify-between px-4 border-b transition-colors duration-300",
                highContrast
                    ? "bg-black border-white text-white"
                    : "bg-white/60 dark:bg-slate-900/60 backdrop-blur-xl border-white/20 dark:border-white/10"
            )}
        >
            <div className="flex items-center gap-4">
                <Button
                    variant="ghost"
                    size="icon"
                    onClick={onMenuClick}
                    className={cn(
                        "md:hidden",
                        highContrast
                            ? "hover:bg-neutral-800 text-white"
                            : "hover:bg-white/50 dark:hover:bg-slate-800/50"
                    )}
                    aria-label="Toggle Sidebar"
                >
                    <Menu className="h-6 w-6" />
                </Button>
            </div>

            <div className="flex items-center gap-4">
                <div className={cn(
                    "hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium border",
                    highContrast
                        ? "border-white text-white"
                        : "bg-white/50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700"
                )}>
                    <User className="h-4 w-4" />
                    <span>{userEmail || "Student"}</span>
                </div>

                {/* We'll pass signout action from layout or use next-auth/react */}
                <Button
                    variant="outline"
                    size="sm"
                    className={cn(
                        "gap-2",
                        highContrast
                            ? "bg-black border-white text-white hover:bg-neutral-800"
                            : "bg-white dark:bg-slate-950 hover:bg-red-50 hover:text-red-600 hover:border-red-200"
                    )}
                    onClick={() => {
                        // Will trigger sign out via form in layout component ideally, or next-auth redirect
                        window.location.href = "/api/auth/signout?callbackUrl=/login"
                    }}
                >
                    <LogOut className="h-4 w-4" />
                    <span className="hidden sm:inline">Sign Out</span>
                </Button>
            </div>
        </header>
    )
}
