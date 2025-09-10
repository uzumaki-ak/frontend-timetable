import { redirect } from "next/navigation"
import { auth, currentUser } from "@clerk/nextjs/server"
import { getCurrentUser, createUserIfNotExists } from "@/lib/auth"
import { DashboardShell } from "@/components/dashboard/dashboard-shell"
import { SchoolSelector } from "@/components/dashboard/school-selector"
import { QuickActions } from "@/components/dashboard/quick-actions"
import { RecentTimetables } from "@/components/dashboard/recent-timetables"
import { StatsCards } from "@/components/dashboard/stats-cards"

export default async function DashboardPage() {
  const { userId } = await auth()

  if (!userId) {
    redirect("/")
  }

  // Try to get user from database
  let user = await getCurrentUser()

  // If user doesn't exist in database, create them
  if (!user) {
    console.log("User not found in database, creating new user...")
    const clerkUser = await currentUser()
    
    if (clerkUser) {
      const email = clerkUser.emailAddresses[0]?.emailAddress
      const name = clerkUser.firstName && clerkUser.lastName 
        ? `${clerkUser.firstName} ${clerkUser.lastName}` 
        : clerkUser.firstName || clerkUser.lastName || undefined

      if (email) {
        const createdUser = await createUserIfNotExists(clerkUser.id, email, name)
        if (createdUser) {
          user = {
            ...createdUser,
            schools: [],
            name: name ?? null,
            id: createdUser.id!,
            clerkId: createdUser.clerkId!,
            email: createdUser.email!,
            createdAt: createdUser.createdAt!,
            updatedAt: createdUser.updatedAt!
          }
          console.log("User created:", user)
        }
      }
    }
  }

  if (!user) {
    console.error("Failed to create or find user")
    redirect("/")
  }

  return (
    <DashboardShell>
      <div className="space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-balance">Welcome back, {user.name || "User"}!</h1>
            <p className="text-muted-foreground">Manage your school timetables and configurations.</p>
          </div>
          <SchoolSelector />
        </div>

        <StatsCards />
        <QuickActions />
        <RecentTimetables />
      </div>
    </DashboardShell>
  )
}