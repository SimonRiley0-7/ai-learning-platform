"use client"

import { useState } from "react"
import { Sidebar } from "./Sidebar"
import { Topbar } from "./Topbar"
import { useAccessibility } from "@/context/AccessibilityContext"
import { cn } from "@/lib/utils"

interface DashboardLayoutProps {
    children: React.ReactNode
    role: string
    userEmail?: string | null
}

export function DashboardLayoutClient({ children, role, userEmail }: DashboardLayoutProps) {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false)
    const { highContrast } = useAccessibility()

    return (
        <div className={cn(
            "flex h-screen overflow-hidden",
            highContrast
                ? "bg-black text-white"
                : "bg-gradient-to-br from-slate-50 to-indigo-50/30 dark:from-slate-950 dark:to-indigo-950/30"
        )}>
            {/* Sidebar Overlay for Mobile */}
            {isSidebarOpen && (
                <div
                    className="fixed inset-0 z-30 bg-black/50 md:hidden backdrop-blur-sm transition-opacity"
                    onClick={() => setIsSidebarOpen(false)}
                />
            )}

            {/* Sidebar */}
            <div
                className={cn(
                    "fixed inset-y-0 left-0 z-40 w-64 transform transition-transform duration-300 ease-in-out md:relative md:translate-x-0 h-full",
                    isSidebarOpen ? "translate-x-0" : "-translate-x-full"
                )}
            >
                <Sidebar role={role} isOpen={isSidebarOpen} />
            </div>

            {/* Main Content wrapper */}
            <div className="flex flex-1 flex-col overflow-hidden w-full relative z-10 transition-colors">
                <Topbar
                    onMenuClick={() => setIsSidebarOpen(!isSidebarOpen)}
                    userEmail={userEmail}
                />

                <main className={cn(
                    "flex-1 overflow-y-auto w-full",
                    highContrast ? "bg-black" : "bg-transparent"
                )}>
                    {children}
                </main>
            </div>
        </div>
    )
}
