"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Search, Plus, BookOpen, Users, Clock, Building } from "lucide-react"
import { LessonDialog } from "./lesson-dialog"

// Mock data - replace with actual API calls
const mockLessons = [
  {
    id: "1",
    teacher: "Barbara Robinson",
    subject: "ELEC",
    class: "6B",
    division: "Whole class",
    rooms: "Default",
    everyTwoWeeks: false,
    lessonsPerWeek: 2,
    building: "School",
    importance: "Default",
  },
  {
    id: "2",
    teacher: "Charles Underwood",
    subject: "CIV",
    class: "8B",
    division: "Whole class",
    rooms: "Default",
    everyTwoWeeks: false,
    lessonsPerWeek: 1,
    building: "School",
    importance: "Default",
  },
  {
    id: "3",
    teacher: "Charles Underwood",
    subject: "CIV",
    class: "8A",
    division: "Whole class",
    rooms: "Default",
    everyTwoWeeks: false,
    lessonsPerWeek: 1,
    building: "School",
    importance: "Default",
  },
  {
    id: "4",
    teacher: "Christopher Smith",
    subject: "CHEM",
    class: "7B",
    division: "Whole class",
    rooms: "Default",
    everyTwoWeeks: false,
    lessonsPerWeek: 2,
    building: "School",
    importance: "Default",
  },
  {
    id: "5",
    teacher: "Christopher Smith",
    subject: "CHEM",
    class: "7A",
    division: "Whole class",
    rooms: "Default",
    everyTwoWeeks: false,
    lessonsPerWeek: 3,
    building: "School",
    importance: "Default",
  },
]

export function LessonsManagement() {
  const [lessons, setLessons] = useState(mockLessons)
  const [searchQuery, setSearchQuery] = useState("")
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [selectedLesson, setSelectedLesson] = useState<any>(null)

  const filteredLessons = lessons.filter(
    (lesson) =>
      lesson.teacher.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lesson.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lesson.class.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const stats = {
    totalLessons: lessons.length,
    totalWeeklyLessons: lessons.reduce((sum, lesson) => sum + lesson.lessonsPerWeek, 0),
    uniqueTeachers: new Set(lessons.map((l) => l.teacher)).size,
    uniqueSubjects: new Set(lessons.map((l) => l.subject)).size,
  }

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Lessons</CardTitle>
            <BookOpen className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-pastel-blue">{stats.totalLessons}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Weekly Lessons</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-pastel-green">{stats.totalWeeklyLessons}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Teachers</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-pastel-yellow">{stats.uniqueTeachers}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Subjects</CardTitle>
            <Building className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-pastel-pink">{stats.uniqueSubjects}</div>
          </CardContent>
        </Card>
      </div>

      {/* Actions Bar */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="relative">
            <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Teacher, subject, class..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-8 w-[300px]"
            />
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline" className="bg-pastel-purple/10 border-pastel-purple/20 hover:bg-pastel-purple/20">
            Rooms
          </Button>
          <Button variant="outline" className="bg-pastel-blue/10 border-pastel-blue/20 hover:bg-pastel-blue/20">
            Quick add
          </Button>
          <Button onClick={() => setIsAddDialogOpen(true)} className="bg-pastel-blue hover:bg-pastel-blue/90">
            <Plus className="mr-2 h-4 w-4" />
            Add lessons
          </Button>
        </div>
      </div>

      {/* Lessons Table */}
      <Card>
        <CardHeader>
          <CardTitle>Lessons</CardTitle>
          <CardDescription>Manage lesson assignments and scheduling preferences</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredLessons.map((lesson) => (
              <div
                key={lesson.id}
                className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50"
              >
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 rounded-full bg-pastel-green/20 flex items-center justify-center">
                    <span className="text-sm font-medium text-pastel-green">{lesson.subject.substring(0, 2)}</span>
                  </div>
                  <div>
                    <h3 className="font-medium">{lesson.teacher}</h3>
                    <p className="text-sm text-muted-foreground">
                      {lesson.subject} • {lesson.class} • {lesson.division}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-6 text-sm text-muted-foreground">
                  <div className="text-center">
                    <div className="font-medium text-foreground">{lesson.lessonsPerWeek}</div>
                    <div>Lessons/week</div>
                  </div>
                  <div className="text-center">
                    <div className="font-medium text-foreground">{lesson.rooms}</div>
                    <div>Rooms</div>
                  </div>
                  <div className="text-center">
                    <div className="font-medium text-foreground">{lesson.building}</div>
                    <div>Building</div>
                  </div>
                  <div className="flex items-center space-x-2">
                    {lesson.everyTwoWeeks && (
                      <Badge variant="outline" className="text-xs border-blue-200 text-blue-700">
                        Every 2 weeks
                      </Badge>
                    )}
                    <Badge variant="outline" className="text-xs">
                      {lesson.importance}
                    </Badge>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setSelectedLesson(lesson)
                      setIsAddDialogOpen(true)
                    }}
                  >
                    Edit
                  </Button>
                  <Button variant="outline" size="sm" className="text-red-600 hover:text-red-700 bg-transparent">
                    Delete
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Dialog */}
      <LessonDialog
        open={isAddDialogOpen}
        onOpenChange={setIsAddDialogOpen}
        lesson={selectedLesson}
        onClose={() => {
          setSelectedLesson(null)
          setIsAddDialogOpen(false)
        }}
      />
    </div>
  )
}
