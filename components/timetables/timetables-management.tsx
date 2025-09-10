"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, Clock, Users, BookOpen, Download, Share, RefreshCw, Eye } from "lucide-react"
import { TimetableViewer } from "./timetable-viewer"

// Mock data for generated timetables
const mockTimetables = [
  {
    id: "1",
    name: "Timetable from 7/10/24, 8:41 AM",
    status: "Generated",
    createdAt: "2024-07-10T08:41:00Z",
    classes: ["5A", "5B", "6A", "6B", "7A", "7B", "8A", "8B"],
    teachers: 12,
    subjects: 8,
    totalLessons: 156,
    conflicts: 0,
  },
  {
    id: "2",
    name: "Timetable from 7/9/24, 2:15 PM",
    status: "Generated",
    createdAt: "2024-07-09T14:15:00Z",
    classes: ["5A", "5B", "6A", "6B", "7A", "7B", "8A", "8B"],
    teachers: 12,
    subjects: 8,
    totalLessons: 156,
    conflicts: 2,
  },
]

export function TimetablesManagement() {
  const [timetables, setTimetables] = useState(mockTimetables)
  const [selectedTimetable, setSelectedTimetable] = useState(mockTimetables[0])
  const [viewMode, setViewMode] = useState("list")

  const handleViewTimetable = (timetable: any) => {
    setSelectedTimetable(timetable)
    setViewMode("viewer")
  }

  if (viewMode === "viewer") {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <Button variant="outline" onClick={() => setViewMode("list")}>
            ← Back to Timetables
          </Button>
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm">
              <Download className="mr-2 h-4 w-4" />
              Export
            </Button>
            <Button variant="outline" size="sm">
              <Share className="mr-2 h-4 w-4" />
              Share
            </Button>
          </div>
        </div>
        <TimetableViewer timetable={selectedTimetable} />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Generated Timetables</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-pastel-blue">{timetables.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Classes</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-pastel-green">8</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Lessons</CardTitle>
            <BookOpen className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-pastel-yellow">156</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Conflicts</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-500">0</div>
          </CardContent>
        </Card>
      </div>

      {/* Actions Bar */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold">Generated Timetables</h2>
          <p className="text-sm text-muted-foreground">View and manage your school timetables</p>
        </div>
        <Button className="bg-pastel-blue hover:bg-pastel-blue/90">
          <RefreshCw className="mr-2 h-4 w-4" />
          Generate New
        </Button>
      </div>

      {/* Timetables List */}
      <div className="space-y-4">
        {timetables.map((timetable) => (
          <Card key={timetable.id} className="hover:shadow-md transition-shadow">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-lg">{timetable.name}</CardTitle>
                  <CardDescription>
                    Generated on {new Date(timetable.createdAt).toLocaleDateString()} at{" "}
                    {new Date(timetable.createdAt).toLocaleTimeString()}
                  </CardDescription>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge
                    variant={timetable.conflicts === 0 ? "default" : "destructive"}
                    className={timetable.conflicts === 0 ? "bg-green-100 text-green-800" : ""}
                  >
                    {timetable.conflicts === 0 ? "No Conflicts" : `${timetable.conflicts} Conflicts`}
                  </Badge>
                  <Badge variant="outline">{timetable.status}</Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-pastel-blue">{timetable.classes.length}</div>
                  <div className="text-sm text-muted-foreground">Classes</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-pastel-green">{timetable.teachers}</div>
                  <div className="text-sm text-muted-foreground">Teachers</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-pastel-yellow">{timetable.subjects}</div>
                  <div className="text-sm text-muted-foreground">Subjects</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-pastel-pink">{timetable.totalLessons}</div>
                  <div className="text-sm text-muted-foreground">Total Lessons</div>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-muted-foreground">Classes:</span>
                  <div className="flex flex-wrap gap-1">
                    {timetable.classes.slice(0, 4).map((className) => (
                      <Badge key={className} variant="secondary" className="text-xs">
                        {className}
                      </Badge>
                    ))}
                    {timetable.classes.length > 4 && (
                      <Badge variant="secondary" className="text-xs">
                        +{timetable.classes.length - 4} more
                      </Badge>
                    )}
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Button variant="outline" size="sm">
                    <Download className="mr-2 h-4 w-4" />
                    Export
                  </Button>
                  <Button size="sm" onClick={() => handleViewTimetable(timetable)}>
                    <Eye className="mr-2 h-4 w-4" />
                    View
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
