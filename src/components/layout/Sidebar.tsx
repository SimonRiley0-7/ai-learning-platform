"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import {
    LayoutDashboard,
    BookOpen,
    Users,
    Settings,
    ShieldCheck,
    GraduationCap,
    Lock,
    BarChart3
} from "lucide-react"
import { useAccessibility } from "@/context/AccessibilityContext"

export function Sidebar({ role, isOpen }: { role: string; isOpen: boolean }) {
    const pathname = usePathname()
    const { highContrast } = useAccessibility()

    const navLinks = {
        CANDIDATE: [
            { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
            { href: "/dashboard/courses", label: "My Learning", icon: BookOpen },
            { href: "/dashboard/results", label: "Progress & Results", icon: GraduationCap },
            { href: "/dashboard/settings", label: "Accessibility Profile", icon: Settings },
        ],
        INSTRUCTOR: [
            { href: "/dashboard", label: "Teacher Dashboard", icon: LayoutDashboard },
            { href: "/instructor/courses", label: "Manage Courses", icon: BookOpen },
            { href: "/instructor/students", label: "Student Analytics", icon: Users },
            { href: "/dashboard/settings", label: "Settings", icon: Settings },
        ],
        SUPERVISOR: [ // Not a discrete enum in default DB, but usually an ADMIN or special feature
            { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
            { href: "/dashboard/supervisor", label: "Exam Control", icon: Lock },
            { href: "/dashboard/verify-pwd", label: "PWD verifications", icon: ShieldCheck },
        ],
        ADMIN: [
            { href: "/dashboard", label: "Platform Analytics", icon: BarChart3 },
            { href: "/dashboard/users", label: "Manage Users", icon: Users },
            { href: "/dashboard/settings", label: "Global Settings", icon: Settings },
        ]
    }

    const currentLinks = navLinks[role as keyof typeof navLinks] || navLinks.CANDIDATE

    return (
        <aside
            className={cn(
                "fixed inset-y-0 left-0 z-40 w-64 transform transition-transform duration-300 ease-in-out md:relative md:translate-x-0 border-r",
                isOpen ? "translate-x-0" : "-translate-x-full",
                highContrast
                    ? "bg-black border-white text-white"
                    : "bg-white/60 dark:bg-slate-900/60 backdrop-blur-xl border-white/20 dark:border-white/10"
            )}
        >
            <div className="flex h-full flex-col px-4 py-6">
                <div className="mb-10 px-2">
                    <h2 className="text-2xl font-bold tracking-tight bg-gradient-to-br from-indigo-600 to-purple-600 dark:from-indigo-400 dark:to-purple-400 bg-clip-text text-transparent [.high-contrast_&]:text-white [.high-contrast_&]:!bg-none">
                        Auto<span className="font-light">mata</span>
                    </h2>
                </div>

                <nav className="flex-1 space-y-2">
                    {currentLinks.map((link) => {
                        const Icon = link.icon
                        const isActive = pathname === link.href

                        return (
                            <Link
                                key={link.href}
                                href={link.href}
                                className={cn(
                                    "flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition-all focus:outline focus:outline-2 focus:outline-blue-500",
                                    isActive
                                        ? highContrast
                                            ? "bg-white text-black"
                                            : "bg-gradient-to-r from-blue-600/10 to-indigo-600/10 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-900/50 shadow-sm"
                                        : highContrast
                                            ? "text-white hover:bg-neutral-800"
                                            : "text-slate-600 dark:text-slate-400 hover:bg-white/50 dark:hover:bg-slate-800/50 hover:text-slate-900 dark:hover:text-slate-200"
                                )}
                            >
                                <Icon className="h-5 w-5" />
                                {link.label}
                            </Link>
                        )
                    })}
                </nav>
            </div>
        </aside>
    )
}
