import { redirect } from "next/navigation"
import { getCurrentUser } from "@/lib/auth"
import { DashboardShell } from "@/components/dashboard/dashboard-shell"
import { SubjectsManagement } from "@/components/subjects/subjects-management"

export default async function SubjectsPage() {
  const user = await getCurrentUser()

  if (!user) {
    redirect("/")
  }

  return (
    <DashboardShell>
      <SubjectsManagement />
    </DashboardShell>
  )
}
