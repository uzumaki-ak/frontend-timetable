import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Calendar, Plus } from "lucide-react"
import Link from "next/link"

export function RecentTimetables() {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Recent Timetables</CardTitle>
            <CardDescription>Your recently generated timetables</CardDescription>
          </div>
          <Button asChild>
            <Link href="/dashboard/timetables/new">
              <Plus className="mr-2 h-4 w-4" />
              Generate New
            </Link>
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="text-center py-12">
          <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <div className="text-muted-foreground mb-4">No timetables generated yet</div>
          <Button asChild>
            <Link href="/dashboard/school/new">Create your first school to get started</Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
