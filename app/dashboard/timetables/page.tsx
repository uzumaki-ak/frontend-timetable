import { Suspense } from "react"
import { TimetablesManagement } from "@/components/timetables/timetables-management"
import { DashboardShell } from "@/components/dashboard/dashboard-shell"

export default function TimetablesPage() {
  return (
    <DashboardShell>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Timetables</h1>
          <p className="text-muted-foreground">Generate and manage school timetables</p>
        </div>
        <Suspense fallback={<div>Loading...</div>}>
          <TimetablesManagement />
        </Suspense>
      </div>
    </DashboardShell>
  )
}
