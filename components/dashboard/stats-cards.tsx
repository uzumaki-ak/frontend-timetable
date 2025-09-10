import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { School, Calendar, Users, BookOpen } from "lucide-react"

export function StatsCards() {
  const stats = [
    {
      title: "Schools",
      value: "0",
      description: "Total schools configured",
      icon: School,
      color: "text-chart-1",
    },
    {
      title: "Timetables",
      value: "0",
      description: "Generated this month",
      icon: Calendar,
      color: "text-chart-2",
    },
    {
      title: "Teachers",
      value: "0",
      description: "Across all schools",
      icon: Users,
      color: "text-chart-3",
    },
    {
      title: "Subjects",
      value: "0",
      description: "Total subjects",
      icon: BookOpen,
      color: "text-chart-4",
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, index) => (
        <Card key={index}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
            <stat.icon className={`h-4 w-4 ${stat.color}`} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stat.value}</div>
            <p className="text-xs text-muted-foreground">{stat.description}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
