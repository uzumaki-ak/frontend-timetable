"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Plus, Search, Edit, Trash2, Users } from "lucide-react"

export function ClassesManagement() {
  const [classes, setClasses] = useState([
    {
      id: "1",
      name: "5A",
      grade: 5,
      section: "A",
      startTime: "08:00",
      endTime: "15:00",
      latestStart: "09:00",
      minLessons: 4,
      maxLessons: 6,
      studentCount: 25,
    },
    {
      id: "2",
      name: "5B",
      grade: 5,
      section: "B",
      startTime: "08:00",
      endTime: "15:00",
      latestStart: "09:00",
      minLessons: 4,
      maxLessons: 6,
      studentCount: 28,
    },
    {
      id: "3",
      name: "6A",
      grade: 6,
      section: "A",
      startTime: "08:00",
      endTime: "15:00",
      latestStart: "09:00",
      minLessons: 4,
      maxLessons: 6,
      studentCount: 22,
    },
  ])

  const [searchTerm, setSearchTerm] = useState("")
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [editingClass, setEditingClass] = useState<any>(null)
  const [newClass, setNewClass] = useState({
    name: "",
    grade: 5,
    section: "A",
    startTime: "08:00",
    endTime: "15:00",
    latestStart: "09:00",
    minLessons: 4,
    maxLessons: 6,
    studentCount: 0,
  })

  const filteredClasses = classes.filter(
    (cls) =>
      cls.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      cls.grade.toString().includes(searchTerm) ||
      cls.section.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const addClass = () => {
    const classToAdd = {
      ...newClass,
      id: Date.now().toString(),
    }
    setClasses([...classes, classToAdd])
    setNewClass({
      name: "",
      grade: 5,
      section: "A",
      startTime: "08:00",
      endTime: "15:00",
      latestStart: "09:00",
      minLessons: 4,
      maxLessons: 6,
      studentCount: 0,
    })
    setIsAddDialogOpen(false)
  }

  const updateClass = (updatedClass: any) => {
    setClasses(classes.map((cls) => (cls.id === updatedClass.id ? updatedClass : cls)))
    setEditingClass(null)
  }

  const deleteClass = (id: string) => {
    setClasses(classes.filter((cls) => cls.id !== id))
  }

  const generateDefaultClasses = () => {
    const defaultClasses = []
    for (let grade = 5; grade <= 12; grade++) {
      for (const section of ["A", "B", "C", "D"]) {
        defaultClasses.push({
          id: `${grade}${section}-${Date.now()}`,
          name: `${grade}${section}`,
          grade,
          section,
          startTime: "08:00",
          endTime: "15:00",
          latestStart: "09:00",
          minLessons: 4,
          maxLessons: 6,
          studentCount: Math.floor(Math.random() * 15) + 20, // 20-35 students
        })
      }
    }
    setClasses([...classes, ...defaultClasses])
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-balance">Classes Management</h1>
          <p className="text-muted-foreground">Manage your school's classes and their configurations.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={generateDefaultClasses}>
            Generate Default Classes
          </Button>
          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                Add Class
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add New Class</DialogTitle>
                <DialogDescription>Create a new class for your school.</DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="className">Class Name *</Label>
                    <Input
                      id="className"
                      placeholder="e.g., 5A"
                      value={newClass.name}
                      onChange={(e) => setNewClass({ ...newClass, name: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="grade">Grade *</Label>
                    <Input
                      id="grade"
                      type="number"
                      min="1"
                      max="12"
                      value={newClass.grade}
                      onChange={(e) => setNewClass({ ...newClass, grade: Number.parseInt(e.target.value) })}
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="section">Section *</Label>
                    <Input
                      id="section"
                      placeholder="e.g., A"
                      value={newClass.section}
                      onChange={(e) => setNewClass({ ...newClass, section: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="studentCount">Student Count</Label>
                    <Input
                      id="studentCount"
                      type="number"
                      min="0"
                      value={newClass.studentCount}
                      onChange={(e) => setNewClass({ ...newClass, studentCount: Number.parseInt(e.target.value) })}
                    />
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="startTime">Start Time</Label>
                    <Input
                      id="startTime"
                      type="time"
                      value={newClass.startTime}
                      onChange={(e) => setNewClass({ ...newClass, startTime: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="endTime">End Time</Label>
                    <Input
                      id="endTime"
                      type="time"
                      value={newClass.endTime}
                      onChange={(e) => setNewClass({ ...newClass, endTime: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="latestStart">Latest Start</Label>
                    <Input
                      id="latestStart"
                      type="time"
                      value={newClass.latestStart}
                      onChange={(e) => setNewClass({ ...newClass, latestStart: e.target.value })}
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="minLessons">Min Lessons/Day</Label>
                    <Input
                      id="minLessons"
                      type="number"
                      min="1"
                      max="12"
                      value={newClass.minLessons}
                      onChange={(e) => setNewClass({ ...newClass, minLessons: Number.parseInt(e.target.value) })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="maxLessons">Max Lessons/Day</Label>
                    <Input
                      id="maxLessons"
                      type="number"
                      min="1"
                      max="12"
                      value={newClass.maxLessons}
                      onChange={(e) => setNewClass({ ...newClass, maxLessons: Number.parseInt(e.target.value) })}
                    />
                  </div>
                </div>
                <div className="flex justify-end gap-2">
                  <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={addClass} disabled={!newClass.name}>
                    Add Class
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Classes</CardTitle>
            <Users className="h-4 w-4 text-chart-1" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{classes.length}</div>
            <p className="text-xs text-muted-foreground">Across all grades</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Students</CardTitle>
            <Users className="h-4 w-4 text-chart-2" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{classes.reduce((sum, cls) => sum + cls.studentCount, 0)}</div>
            <p className="text-xs text-muted-foreground">Enrolled students</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Grade Levels</CardTitle>
            <Users className="h-4 w-4 text-chart-3" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{new Set(classes.map((cls) => cls.grade)).size}</div>
            <p className="text-xs text-muted-foreground">Different grades</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Class Size</CardTitle>
            <Users className="h-4 w-4 text-chart-4" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {classes.length > 0
                ? Math.round(classes.reduce((sum, cls) => sum + cls.studentCount, 0) / classes.length)
                : 0}
            </div>
            <p className="text-xs text-muted-foreground">Students per class</p>
          </CardContent>
        </Card>
      </div>

      {/* Classes Table */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Classes</CardTitle>
              <CardDescription>Manage and configure your school classes</CardDescription>
            </div>
            <div className="relative w-64">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search classes..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {filteredClasses.length === 0 ? (
            <div className="text-center py-12">
              <Users className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <div className="text-muted-foreground mb-4">
                {searchTerm ? "No classes found matching your search" : "No classes configured yet"}
              </div>
              <Button onClick={() => setIsAddDialogOpen(true)}>
                <Plus className="mr-2 h-4 w-4" />
                Add Your First Class
              </Button>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Class</TableHead>
                  <TableHead>Grade</TableHead>
                  <TableHead>Section</TableHead>
                  <TableHead>Students</TableHead>
                  <TableHead>Schedule</TableHead>
                  <TableHead>Lessons/Day</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredClasses.map((cls) => (
                  <TableRow key={cls.id}>
                    <TableCell className="font-medium">{cls.name}</TableCell>
                    <TableCell>
                      <Badge variant="outline">Grade {cls.grade}</Badge>
                    </TableCell>
                    <TableCell>{cls.section}</TableCell>
                    <TableCell>{cls.studentCount}</TableCell>
                    <TableCell className="text-sm">
                      {cls.startTime} - {cls.endTime}
                    </TableCell>
                    <TableCell>
                      {cls.minLessons}-{cls.maxLessons}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Button variant="ghost" size="icon" onClick={() => setEditingClass(cls)}>
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" onClick={() => deleteClass(cls.id)}>
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      {/* Edit Dialog */}
      {editingClass && (
        <Dialog open={!!editingClass} onOpenChange={() => setEditingClass(null)}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Edit Class</DialogTitle>
              <DialogDescription>Update class information and settings.</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="editClassName">Class Name *</Label>
                  <Input
                    id="editClassName"
                    value={editingClass.name}
                    onChange={(e) => setEditingClass({ ...editingClass, name: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="editGrade">Grade *</Label>
                  <Input
                    id="editGrade"
                    type="number"
                    min="1"
                    max="12"
                    value={editingClass.grade}
                    onChange={(e) => setEditingClass({ ...editingClass, grade: Number.parseInt(e.target.value) })}
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="editSection">Section *</Label>
                  <Input
                    id="editSection"
                    value={editingClass.section}
                    onChange={(e) => setEditingClass({ ...editingClass, section: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="editStudentCount">Student Count</Label>
                  <Input
                    id="editStudentCount"
                    type="number"
                    min="0"
                    value={editingClass.studentCount}
                    onChange={(e) =>
                      setEditingClass({ ...editingClass, studentCount: Number.parseInt(e.target.value) })
                    }
                  />
                </div>
              </div>
              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setEditingClass(null)}>
                  Cancel
                </Button>
                <Button onClick={() => updateClass(editingClass)}>Update Class</Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  )
}
