import { Suspense } from "react"
import { Chatbot } from "@/components/chat/chatbot"
import { DashboardShell } from "@/components/dashboard/dashboard-shell"

export default function ChatPage() {
  return (
    <DashboardShell>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">AI Assistant</h1>
          <p className="text-muted-foreground">Chat with Horarium AI about your timetables and schedules</p>
        </div>
        <div className="flex justify-center">
          <Suspense fallback={<div>Loading...</div>}>
            <Chatbot className="max-w-2xl" />
          </Suspense>
        </div>
      </div>
    </DashboardShell>
  )
}
