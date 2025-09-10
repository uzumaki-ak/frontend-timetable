import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { School, Calendar, Users, BookOpen } from "lucide-react"
import Link from "next/link"

export function QuickActions() {
  const actions = [
    {
      title: "Create New School",
      description: "Set up a new school configuration",
      icon: School,
      href: "/dashboard/school/new",
      color: "bg-chart-1",
    },
    {
      title: "Generate Timetable",
      description: "Create optimized schedules",
      icon: Calendar,
      href: "/dashboard/timetables/new",
      color: "bg-chart-2",
    },
    {
      title: "Manage Teachers",
      description: "Add and configure teachers",
      icon: Users,
      href: "/dashboard/teachers",
      color: "bg-chart-3",
    },
    {
      title: "Add Subjects",
      description: "Configure school subjects",
      icon: BookOpen,
      href: "/dashboard/subjects",
      color: "bg-chart-4",
    },
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle>Quick Actions</CardTitle>
        <CardDescription>Get started with common tasks</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {actions.map((action, index) => (
            <Button
              key={index}
              asChild
              variant="outline"
              className="h-auto p-4 flex flex-col items-center space-y-2 bg-transparent"
            >
              <Link href={action.href}>
                <div className={`w-12 h-12 ${action.color} rounded-lg flex items-center justify-center`}>
                  <action.icon className="h-6 w-6 text-background" />
                </div>
                <div className="text-center">
                  <div className="font-medium">{action.title}</div>
                  <div className="text-xs text-muted-foreground">{action.description}</div>
                </div>
              </Link>
            </Button>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
