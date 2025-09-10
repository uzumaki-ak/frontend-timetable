"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Star, RotateCcw, Printer, RefreshCw, Download, Share2 } from "lucide-react"
import { cn } from "@/lib/utils"

interface TimetableViewerProps {
  timetable: any
}

// Mock timetable data
const mockTimetableData = {
  "5A": {
    Monday: [
      { subject: "HIS", teacher: "Mary Nelson", color: "bg-blue-200 text-blue-800" },
      { subject: "MATH", teacher: "Emily Baker", color: "bg-green-200 text-green-800" },
      { subject: "MATH", teacher: "Emily Baker", color: "bg-green-200 text-green-800" },
      { subject: "FRE", teacher: "Robert Harris", color: "bg-teal-200 text-teal-800" },
      { subject: "ART", teacher: "William King", color: "bg-purple-200 text-purple-800" },
    ],
    Tuesday: [
      { subject: "GEO", teacher: "Patricia Johnson", color: "bg-yellow-200 text-yellow-800" },
      { subject: "GER", teacher: "John Anderson", color: "bg-cyan-200 text-cyan-800" },
      { subject: "ENG", teacher: "Michael Davis", color: "bg-green-200 text-green-800" },
      { subject: "HIS", teacher: "Mary Nelson", color: "bg-blue-200 text-blue-800" },
      { subject: "TECH", teacher: "David Miller", color: "bg-indigo-200 text-indigo-800" },
    ],
    Wednesday: [
      { subject: "MATH", teacher: "Emily Baker", color: "bg-green-200 text-green-800" },
      { subject: "REL", teacher: "Thomas Owens", color: "bg-purple-200 text-purple-800" },
      { subject: "ENG", teacher: "Michael Davis", color: "bg-green-200 text-green-800" },
      { subject: "PE", teacher: "Linda Edwards", color: "bg-pink-200 text-pink-800" },
      { subject: "", teacher: "", color: "" },
    ],
    Thursday: [
      { subject: "MATH", teacher: "Emily Baker", color: "bg-green-200 text-green-800" },
      { subject: "ENG", teacher: "Michael Davis", color: "bg-green-200 text-green-800" },
      { subject: "ELEC", teacher: "James Foster", color: "bg-blue-200 text-blue-800" },
      { subject: "GER", teacher: "John Anderson", color: "bg-cyan-200 text-cyan-800" },
      { subject: "PE", teacher: "Linda Edwards", color: "bg-pink-200 text-pink-800" },
    ],
    Friday: [
      { subject: "ELEC", teacher: "James Foster", color: "bg-blue-200 text-blue-800" },
      { subject: "ENG", teacher: "Michael Davis", color: "bg-green-200 text-green-800" },
      { subject: "ENG", teacher: "Michael Davis", color: "bg-green-200 text-green-800" },
      { subject: "FRE", teacher: "Robert Harris", color: "bg-teal-200 text-teal-800" },
      { subject: "BIO", teacher: "Susan Graham", color: "bg-lime-200 text-lime-800" },
    ],
  },
  "5B": {
    Monday: [
      { subject: "MATH", teacher: "Emily Baker", color: "bg-green-200 text-green-800" },
      { subject: "ENG", teacher: "Michael Davis", color: "bg-green-200 text-green-800" },
      { subject: "HIS", teacher: "Mary Nelson", color: "bg-blue-200 text-blue-800" },
      { subject: "PE", teacher: "Linda Edwards", color: "bg-pink-200 text-pink-800" },
      { subject: "MUS", teacher: "Sarah Carter", color: "bg-yellow-200 text-yellow-800" },
    ],
    Tuesday: [
      { subject: "GEO", teacher: "Patricia Johnson", color: "bg-yellow-200 text-yellow-800" },
      { subject: "MATH", teacher: "Emily Baker", color: "bg-green-200 text-green-800" },
      { subject: "FRE", teacher: "Robert Harris", color: "bg-teal-200 text-teal-800" },
      { subject: "ART", teacher: "William King", color: "bg-purple-200 text-purple-800" },
      { subject: "TECH", teacher: "David Miller", color: "bg-indigo-200 text-indigo-800" },
    ],
    Wednesday: [
      { subject: "ENG", teacher: "Michael Davis", color: "bg-green-200 text-green-800" },
      { subject: "MATH", teacher: "Emily Baker", color: "bg-green-200 text-green-800" },
      { subject: "GER", teacher: "John Anderson", color: "bg-cyan-200 text-cyan-800" },
      { subject: "BIO", teacher: "Susan Graham", color: "bg-lime-200 text-lime-800" },
      { subject: "", teacher: "", color: "" },
    ],
    Thursday: [
      { subject: "REL", teacher: "Thomas Owens", color: "bg-purple-200 text-purple-800" },
      { subject: "ENG", teacher: "Michael Davis", color: "bg-green-200 text-green-800" },
      { subject: "PE", teacher: "Linda Edwards", color: "bg-pink-200 text-pink-800" },
      { subject: "HIS", teacher: "Mary Nelson", color: "bg-blue-200 text-blue-800" },
      { subject: "ELEC", teacher: "James Foster", color: "bg-blue-200 text-blue-800" },
    ],
    Friday: [
      { subject: "MATH", teacher: "Emily Baker", color: "bg-green-200 text-green-800" },
      { subject: "GEO", teacher: "Patricia Johnson", color: "bg-yellow-200 text-yellow-800" },
      { subject: "ART", teacher: "William King", color: "bg-purple-200 text-purple-800" },
      { subject: "MUS", teacher: "Sarah Carter", color: "bg-yellow-200 text-yellow-800" },
      { subject: "", teacher: "", color: "" },
    ],
  },
}

const timeSlots = ["8:00 AM", "9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "1:00 PM"]
const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"]

export function TimetableViewer({ timetable }: TimetableViewerProps) {
  const [viewFor, setViewFor] = useState("Students")
  const [selectedClass, setSelectedClass] = useState("5A")

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center space-x-2">
                <span>{timetable.name}</span>
                <Button variant="ghost" size="sm">
                  <Star className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="sm">
                  <RotateCcw className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="sm">
                  <Printer className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="sm">
                  <RefreshCw className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="sm">
                  <Download className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="sm">
                  <Share2 className="h-4 w-4" />
                </Button>
              </CardTitle>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <span className="text-sm font-medium">View timetable for</span>
                <Select value={viewFor} onValueChange={setViewFor}>
                  <SelectTrigger className="w-[120px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Students">Students</SelectItem>
                    <SelectItem value="Teachers">Teachers</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              {viewFor === "Students" && (
                <Select value={selectedClass} onValueChange={setSelectedClass}>
                  <SelectTrigger className="w-[100px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="5A">5A</SelectItem>
                    <SelectItem value="5B">5B</SelectItem>
                    <SelectItem value="6A">6A</SelectItem>
                    <SelectItem value="6B">6B</SelectItem>
                    <SelectItem value="7A">7A</SelectItem>
                    <SelectItem value="7B">7B</SelectItem>
                    <SelectItem value="8A">8A</SelectItem>
                    <SelectItem value="8B">8B</SelectItem>
                  </SelectContent>
                </Select>
              )}
            </div>
          </div>
          <CardDescription>Generated timetable with optimized scheduling</CardDescription>
        </CardHeader>
      </Card>

      {/* Timetable Grid */}
      <Card>
        <CardHeader>
          <CardTitle className="text-center text-2xl font-bold">{selectedClass}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <div className="min-w-[800px]">
              {/* Header Row */}
              <div className="grid grid-cols-6 gap-2 mb-2">
                <div className="p-2 font-medium text-center"></div>
                {timeSlots.map((time) => (
                  <div key={time} className="p-2 font-medium text-center text-sm bg-muted rounded">
                    {time}
                  </div>
                ))}
              </div>

              {/* Timetable Rows */}
              {days.map((day) => (
                <div key={day} className="grid grid-cols-6 gap-2 mb-2">
                  <div className="p-4 font-medium text-center bg-muted rounded flex items-center justify-center">
                    {day}
                  </div>
                  {mockTimetableData[selectedClass as keyof typeof mockTimetableData][
                    day as keyof (typeof mockTimetableData)["5A"]
                  ].map((lesson, index) => (
                    <div
                      key={index}
                      className={cn(
                        "p-3 rounded text-center text-sm font-medium min-h-[80px] flex flex-col justify-center",
                        lesson.subject ? lesson.color : "bg-gray-50 border-2 border-dashed border-gray-200",
                      )}
                    >
                      {lesson.subject && (
                        <>
                          <div className="font-bold">{lesson.subject}</div>
                          <div className="text-xs opacity-80">{lesson.teacher}</div>
                        </>
                      )}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Legend */}
      <Card>
        <CardHeader>
          <CardTitle className="text-sm">Subject Legend</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-2">
            <Badge className="bg-green-200 text-green-800 justify-center">MATH - Mathematics</Badge>
            <Badge className="bg-green-200 text-green-800 justify-center">ENG - English</Badge>
            <Badge className="bg-blue-200 text-blue-800 justify-center">HIS - History</Badge>
            <Badge className="bg-yellow-200 text-yellow-800 justify-center">GEO - Geography</Badge>
            <Badge className="bg-cyan-200 text-cyan-800 justify-center">GER - German</Badge>
            <Badge className="bg-teal-200 text-teal-800 justify-center">FRE - French</Badge>
            <Badge className="bg-purple-200 text-purple-800 justify-center">ART - Art</Badge>
            <Badge className="bg-pink-200 text-pink-800 justify-center">PE - Physical Education</Badge>
            <Badge className="bg-indigo-200 text-indigo-800 justify-center">TECH - Technology</Badge>
            <Badge className="bg-lime-200 text-lime-800 justify-center">BIO - Biology</Badge>
            <Badge className="bg-blue-200 text-blue-800 justify-center">ELEC - Electronics</Badge>
            <Badge className="bg-yellow-200 text-yellow-800 justify-center">MUS - Music</Badge>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
