"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Plus, X, Search, Edit, Trash2, Home } from "lucide-react"

interface LessonsStepProps {
  data: any
  onUpdate: (data: any) => void
  onNext: () => void
  onPrevious: () => void
}

export function LessonsStep({ data, onUpdate, onNext }: LessonsStepProps) {
  const [lessons, setLessons] = useState(data.lessons || [])
  const [searchTerm, setSearchTerm] = useState("")
  const [isAddingLesson, setIsAddingLesson] = useState(false)

  const teachers = data.teachers || []
  const subjects = data.subjects || []
  const classes = data.classes || []
  const divisions = data.divisions || []

  const addLesson = () => {
    const newLesson = {
      id: Date.now().toString(),
      teacherId: "",
      subjectId: "",
      classId: "",
      divisionId: "",
      building: "School",
      lessonsPerWeek: 1,
      importance: "Default",
      everyTwoWeeks: false,
      minDaysPerWeek: 1,
      maxDaysPerWeek: 5,
      maxLessonsPerDay: 1,
      rooms: "Default",
    }
    setLessons([...lessons, newLesson])
    setIsAddingLesson(true)
  }

  const removeLesson = (id: string) => {
    setLessons(lessons.filter((lesson: any) => lesson.id !== id))
  }

  const updateLesson = (id: string, field: string, value: any) => {
    setLessons(lessons.map((lesson: any) => (lesson.id === id ? { ...lesson, [field]: value } : lesson)))
  }

  const getTeacherName = (teacherId: string) => {
    const teacher = teachers.find((t: any) => t.id === teacherId)
    return teacher?.name || "New teacher"
  }

  const getSubjectName = (subjectId: string) => {
    const subject = subjects.find((s: any) => s.id === subjectId)
    return subject?.name || subject?.code || ""
  }

  const getClassName = (classId: string) => {
    const cls = classes.find((c: any) => c.id === classId)
    return cls?.name || ""
  }

  const getDivisionName = (divisionId: string) => {
    const division = divisions.find((d: any) => d.id === divisionId)
    return division?.name || "Whole class"
  }

  const filteredLessons = lessons.filter((lesson: any) => {
    const teacherName = getTeacherName(lesson.teacherId).toLowerCase()
    const subjectName = getSubjectName(lesson.subjectId).toLowerCase()
    const className = getClassName(lesson.classId).toLowerCase()
    return (
      teacherName.includes(searchTerm.toLowerCase()) ||
      subjectName.includes(searchTerm.toLowerCase()) ||
      className.includes(searchTerm.toLowerCase())
    )
  })

  const handleNext = () => {
    onUpdate({ lessons })
    onNext()
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-balance mb-2">Lessons</h2>
        <p className="text-muted-foreground">Configure lesson assignments between teachers, subjects, and classes.</p>
      </div>

      {lessons.length === 0 ? (
        // Empty state
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-16">
            <div className="w-32 h-32 bg-muted rounded-lg flex items-center justify-center mb-6">
              <div className="w-16 h-16 bg-chart-3 rounded-lg flex items-center justify-center">
                <div className="w-8 h-8 bg-background rounded"></div>
              </div>
            </div>
            <h3 className="text-lg font-semibold mb-2">No lesson added</h3>
            <div className="flex gap-2">
              <Button>
                <Home className="mr-2 h-4 w-4" />
                Import lessons
              </Button>
              <Button onClick={addLesson}>
                <Plus className="mr-2 h-4 w-4" />
                Quick add
              </Button>
              <Button variant="outline" onClick={addLesson}>
                <Plus className="mr-2 h-4 w-4" />
                Add lessons
              </Button>
            </div>
          </CardContent>
        </Card>
      ) : (
        <>
          {/* Add Lesson Form */}
          {isAddingLesson && (
            <Card>
              <CardHeader>
                <CardTitle>Add lessons</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Teacher *</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select teacher" />
                      </SelectTrigger>
                      <SelectContent>
                        {teachers.map((teacher: any) => (
                          <SelectItem key={teacher.id} value={teacher.id}>
                            {teacher.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Subject *</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select subject" />
                      </SelectTrigger>
                      <SelectContent>
                        {subjects.map((subject: any) => (
                          <SelectItem key={subject.id} value={subject.id}>
                            {subject.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-5 gap-4">
                  <div className="space-y-2">
                    <Label>Class/classes *</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select class" />
                      </SelectTrigger>
                      <SelectContent>
                        {classes.map((cls: any) => (
                          <SelectItem key={cls.id} value={cls.id}>
                            {cls.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Building *</Label>
                    <Select defaultValue="school">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="school">School</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Lessons/week *</Label>
                    <Input type="number" min="1" max="10" defaultValue="1" />
                  </div>
                  <div className="space-y-2">
                    <Label>Importance *</Label>
                    <Select defaultValue="default">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="default">Default</SelectItem>
                        <SelectItem value="important">Important</SelectItem>
                        <SelectItem value="less-important">Less Important</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Division *</Label>
                    <Select defaultValue="whole-class">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {divisions.map((division: any) => (
                          <SelectItem key={division.id} value={division.id}>
                            {division.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-4 gap-4">
                  <div className="space-y-2">
                    <Label>Min. days/week</Label>
                    <Select defaultValue="1">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {[1, 2, 3, 4, 5].map((num) => (
                          <SelectItem key={num} value={num.toString()}>
                            {num}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <p className="text-xs text-muted-foreground">
                      The minimum number of days on which the lessons will be scheduled (optional)
                    </p>
                  </div>
                  <div className="space-y-2">
                    <Label>Max. days/week</Label>
                    <Select defaultValue="5">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {[1, 2, 3, 4, 5].map((num) => (
                          <SelectItem key={num} value={num.toString()}>
                            {num}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <p className="text-xs text-muted-foreground">
                      The maximum number of days on which the lessons will be scheduled (optional)
                    </p>
                  </div>
                  <div className="space-y-2">
                    <Label>Max. lessons/day</Label>
                    <Input type="number" min="1" max="8" defaultValue="1" />
                    <p className="text-xs text-muted-foreground">Maximum number of lessons per day (optional)</p>
                  </div>
                  <div className="space-y-2">
                    <Label>Rooms</Label>
                    <Input defaultValue="Default" />
                    <p className="text-xs text-muted-foreground">The list of available rooms</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <Button variant="outline" className="text-destructive bg-transparent">
                    <Trash2 className="mr-2 h-4 w-4" />
                    Delete
                  </Button>
                  <Button variant="outline">
                    <X className="mr-2 h-4 w-4" />
                    Clone
                  </Button>
                  <div className="flex items-center space-x-2">
                    <Checkbox id="everyTwoWeeks" />
                    <Label htmlFor="everyTwoWeeks" className="text-sm">
                      Once every two weeks *
                    </Label>
                  </div>
                </div>

                <div className="flex justify-between">
                  <Button variant="outline" onClick={() => setIsAddingLesson(false)}>
                    Back
                  </Button>
                  <Button onClick={() => setIsAddingLesson(false)}>Save</Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Lessons List */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Lessons</CardTitle>
                  <CardDescription>Manage lesson assignments</CardDescription>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline">
                    <Home className="mr-2 h-4 w-4" />
                    Rooms
                  </Button>
                  <Button onClick={addLesson}>
                    <Plus className="mr-2 h-4 w-4" />
                    Quick add
                  </Button>
                  <Button variant="outline" onClick={addLesson}>
                    <Plus className="mr-2 h-4 w-4" />
                    Add lessons
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Teacher, subject, class..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>

              {/* Lessons Table */}
              <div className="space-y-4">
                <div className="grid grid-cols-9 gap-2 text-xs font-medium text-muted-foreground border-b pb-2">
                  <div>New teacher</div>
                  <div>Subject</div>
                  <div>Class</div>
                  <div>Division</div>
                  <div>Rooms</div>
                  <div>Every two weeks</div>
                  <div>Lessons/week/Imp.</div>
                  <div>Building</div>
                  <div>Actions</div>
                </div>

                {filteredLessons.map((lesson: any) => (
                  <div key={lesson.id} className="grid grid-cols-9 gap-2 items-center text-sm">
                    <div>{getTeacherName(lesson.teacherId)}</div>
                    <div>{getSubjectName(lesson.subjectId)}</div>
                    <div>{getClassName(lesson.classId)}</div>
                    <div>{getDivisionName(lesson.divisionId)}</div>
                    <div>{lesson.rooms}</div>
                    <div className="flex justify-center">
                      <Checkbox checked={lesson.everyTwoWeeks} />
                    </div>
                    <div>{lesson.lessonsPerWeek}</div>
                    <div>{lesson.building}</div>
                    <div className="flex items-center gap-1">
                      <Button variant="ghost" size="icon" className="h-6 w-6">
                        <Edit className="h-3 w-3" />
                      </Button>
                      <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => removeLesson(lesson.id)}>
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </>
      )}

      <div className="flex justify-end">
        <Button onClick={handleNext} size="lg">
          Continue to Timetable Constraints
        </Button>
      </div>
    </div>
  )
}
