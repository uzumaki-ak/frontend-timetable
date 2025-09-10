import { Suspense } from "react"
import { TeachersManagement } from "@/components/teachers/teachers-management"
import { DashboardShell } from "@/components/dashboard/dashboard-shell"

export default function TeachersPage() {
  return (
    <DashboardShell>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Teachers</h1>
          <p className="text-muted-foreground">Manage your school's teaching staff and their availability</p>
        </div>
        <Suspense fallback={<div>Loading...</div>}>
          <TeachersManagement />
        </Suspense>
      </div>
    </DashboardShell>
  )
}
