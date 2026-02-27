import { auth } from "@/auth"
import { DashboardLayoutClient } from "./DashboardLayoutClient"
import { redirect } from "next/navigation"

export async function DashboardLayout({ children }: { children: React.ReactNode }) {
    const session = await auth()

    if (!session?.user) {
        redirect("/login")
    }

    return (
        <DashboardLayoutClient
            role={session.user.role}
            userEmail={session.user.email || session.user.name}
        >
            {children}
        </DashboardLayoutClient>
    )
}
