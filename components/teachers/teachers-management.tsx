"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Search, Plus, Users, Clock, Calendar, CheckCircle } from "lucide-react"
import { TeacherDialog } from "./teacher-dialog"
import { TeacherAvailabilityDialog } from "./teacher-availability-dialog"

// Mock data - replace with actual API calls
const mockTeachers = [
  {
    id: "1",
    name: "Emily Baker",
    email: "emily.baker@school.edu",
    subjects: ["Mathematics", "Physics"],
    minWorkingDays: 1,
    maxWorkingDays: 5,
    maxHoursPerDay: 6,
    hasUnavailability: true,
    hasPreferences: false,
    totalLessons: 24,
    status: "active",
  },
  {
    id: "2",
    name: "Barbara Robinson",
    email: "barbara.robinson@school.edu",
    subjects: ["Electronics"],
    minWorkingDays: 3,
    maxWorkingDays: 5,
    maxHoursPerDay: 8,
    hasUnavailability: false,
    hasPreferences: true,
    totalLessons: 18,
    status: "active",
  },
  {
    id: "3",
    name: "Charles Underwood",
    email: "charles.underwood@school.edu",
    subjects: ["Civics"],
    minWorkingDays: 2,
    maxWorkingDays: 4,
    maxHoursPerDay: 6,
    hasUnavailability: true,
    hasPreferences: true,
    totalLessons: 15,
    status: "active",
  },
]

export function TeachersManagement() {
  const [teachers, setTeachers] = useState(mockTeachers)
  const [searchQuery, setSearchQuery] = useState("")
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [selectedTeacher, setSelectedTeacher] = useState<any>(null)
  const [isAvailabilityDialogOpen, setIsAvailabilityDialogOpen] = useState(false)

  const filteredTeachers = teachers.filter(
    (teacher) =>
      teacher.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      teacher.subjects.some((subject) => subject.toLowerCase().includes(searchQuery.toLowerCase())),
  )

  const stats = {
    total: teachers.length,
    active: teachers.filter((t) => t.status === "active").length,
    withConstraints: teachers.filter((t) => t.hasUnavailability || t.hasPreferences).length,
    totalLessons: teachers.reduce((sum, t) => sum + t.totalLessons, 0),
  }

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Teachers</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-pastel-blue">{stats.total}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Teachers</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-pastel-green">{stats.active}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">With Constraints</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-pastel-yellow">{stats.withConstraints}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Lessons</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-pastel-pink">{stats.totalLessons}</div>
          </CardContent>
        </Card>
      </div>

      {/* Actions Bar */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="relative">
            <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search teachers..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-8 w-[300px]"
            />
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline" className="bg-pastel-blue/10 border-pastel-blue/20 hover:bg-pastel-blue/20">
            Quick add
          </Button>
          <Button onClick={() => setIsAddDialogOpen(true)} className="bg-pastel-blue hover:bg-pastel-blue/90">
            <Plus className="mr-2 h-4 w-4" />
            New teacher
          </Button>
        </div>
      </div>

      {/* Teachers Table */}
      <Card>
        <CardHeader>
          <CardTitle>Teachers</CardTitle>
          <CardDescription>Manage your teaching staff and their scheduling preferences</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredTeachers.map((teacher) => (
              <div
                key={teacher.id}
                className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50"
              >
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 rounded-full bg-pastel-blue/20 flex items-center justify-center">
                    <span className="text-sm font-medium text-pastel-blue">
                      {teacher.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-medium">{teacher.name}</h3>
                    <p className="text-sm text-muted-foreground">{teacher.email}</p>
                    <div className="flex items-center space-x-2 mt-1">
                      {teacher.subjects.map((subject) => (
                        <Badge key={subject} variant="secondary" className="text-xs">
                          {subject}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-6 text-sm text-muted-foreground">
                  <div className="text-center">
                    <div className="font-medium text-foreground">
                      {teacher.minWorkingDays}-{teacher.maxWorkingDays}
                    </div>
                    <div>Working days</div>
                  </div>
                  <div className="text-center">
                    <div className="font-medium text-foreground">{teacher.maxHoursPerDay}h</div>
                    <div>Max hours/day</div>
                  </div>
                  <div className="text-center">
                    <div className="font-medium text-foreground">{teacher.totalLessons}</div>
                    <div>Lessons</div>
                  </div>
                  <div className="flex items-center space-x-2">
                    {teacher.hasUnavailability && (
                      <Badge variant="outline" className="text-xs border-red-200 text-red-700">
                        Unavailable periods
                      </Badge>
                    )}
                    {teacher.hasPreferences && (
                      <Badge variant="outline" className="text-xs border-blue-200 text-blue-700">
                        Preferences
                      </Badge>
                    )}
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setSelectedTeacher(teacher)
                      setIsAvailabilityDialogOpen(true)
                    }}
                  >
                    Availability
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setSelectedTeacher(teacher)
                      setIsAddDialogOpen(true)
                    }}
                  >
                    Edit
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Dialogs */}
      <TeacherDialog
        open={isAddDialogOpen}
        onOpenChange={setIsAddDialogOpen}
        teacher={selectedTeacher}
        onClose={() => {
          setSelectedTeacher(null)
          setIsAddDialogOpen(false)
        }}
      />

      <TeacherAvailabilityDialog
        open={isAvailabilityDialogOpen}
        onOpenChange={setIsAvailabilityDialogOpen}
        teacher={selectedTeacher}
        onClose={() => {
          setSelectedTeacher(null)
          setIsAvailabilityDialogOpen(false)
        }}
      />
    </div>
  )
}
