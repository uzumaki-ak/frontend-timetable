import { redirect } from "next/navigation"
import { getCurrentUser } from "@/lib/auth"
import { DashboardShell } from "@/components/dashboard/dashboard-shell"
import { ClassesManagement } from "@/components/classes/classes-management"

export default async function ClassesPage() {
  const user = await getCurrentUser()

  if (!user) {
    redirect("/")
  }

  return (
    <DashboardShell>
      <ClassesManagement />
    </DashboardShell>
  )
}
