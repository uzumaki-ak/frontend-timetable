import { Suspense } from "react"
import { ConstraintsManagement } from "@/components/constraints/constraints-management"
import { DashboardShell } from "@/components/dashboard/dashboard-shell"

export default function ConstraintsPage() {
  return (
    <DashboardShell>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Timetable Constraints</h1>
          <p className="text-muted-foreground">Configure rules and priorities for timetable generation</p>
        </div>
        <Suspense fallback={<div>Loading...</div>}>
          <ConstraintsManagement />
        </Suspense>
      </div>
    </DashboardShell>
  )
}
