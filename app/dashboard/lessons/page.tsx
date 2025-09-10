import { Suspense } from "react"
import { LessonsManagement } from "@/components/lessons/lessons-management"
import { DashboardShell } from "@/components/dashboard/dashboard-shell"

export default function LessonsPage() {
  return (
    <DashboardShell>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Lessons</h1>
          <p className="text-muted-foreground">Configure lesson assignments and scheduling preferences</p>
        </div>
        <Suspense fallback={<div>Loading...</div>}>
          <LessonsManagement />
        </Suspense>
      </div>
    </DashboardShell>
  )
}
