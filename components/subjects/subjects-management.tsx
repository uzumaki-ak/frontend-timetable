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
import { Plus, Search, Edit, Trash2, BookOpen } from "lucide-react"

export function SubjectsManagement() {
  const [subjects, setSubjects] = useState([
    {
      id: "1",
      name: "Mathematics",
      code: "MATH",
      description: "Core mathematics curriculum",
      color: "#A7D3E0",
      lessonsPerWeek: 5,
      isCore: true,
    },
    {
      id: "2",
      name: "English",
      code: "ENG",
      description: "English language and literature",
      color: "#B2E0B2",
      lessonsPerWeek: 4,
      isCore: true,
    },
    {
      id: "3",
      name: "Science",
      code: "SCI",
      description: "General science curriculum",
      color: "#FFABAB",
      lessonsPerWeek: 3,
      isCore: true,
    },
    {
      id: "4",
      name: "Physical Education",
      code: "PE",
      description: "Physical education and sports",
      color: "#FDD835",
      lessonsPerWeek: 2,
      isCore: false,
    },
  ])

  const [searchTerm, setSearchTerm] = useState("")
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [editingSubject, setEditingSubject] = useState<any>(null)
  const [newSubject, setNewSubject] = useState({
    name: "",
    code: "",
    description: "",
    color: "#A7D3E0",
    lessonsPerWeek: 1,
    isCore: false,
  })

  const colors = [
    "#A7D3E0", // Pastel Blue
    "#B2E0B2", // Pastel Green
    "#FFABAB", // Pastel Pink
    "#FDD835", // Pastel Yellow
    "#D1C4E9", // Pastel Purple
    "#FFCC80", // Pastel Orange
  ]

  const filteredSubjects = subjects.filter(
    (subject) =>
      subject.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      subject.code.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const addSubject = () => {
    const subjectToAdd = {
      ...newSubject,
      id: Date.now().toString(),
      code: newSubject.code || newSubject.name.substring(0, 4).toUpperCase(),
    }
    setSubjects([...subjects, subjectToAdd])
    setNewSubject({
      name: "",
      code: "",
      description: "",
      color: colors[subjects.length % colors.length],
      lessonsPerWeek: 1,
      isCore: false,
    })
    setIsAddDialogOpen(false)
  }

  const updateSubject = (updatedSubject: any) => {
    setSubjects(subjects.map((subject) => (subject.id === updatedSubject.id ? updatedSubject : subject)))
    setEditingSubject(null)
  }

  const deleteSubject = (id: string) => {
    setSubjects(subjects.filter((subject) => subject.id !== id))
  }

  const addDefaultSubjects = () => {
    const defaultSubjects = [
      { name: "History", code: "HIS", description: "World and local history", isCore: true },
      { name: "Geography", code: "GEO", description: "Physical and human geography", isCore: true },
      { name: "Art", code: "ART", description: "Visual arts and creativity", isCore: false },
      { name: "Music", code: "MUS", description: "Music theory and practice", isCore: false },
      { name: "Technology", code: "TECH", description: "Computer science and technology", isCore: false },
      { name: "Chemistry", code: "CHEM", description: "Chemical sciences", isCore: true },
      { name: "Physics", code: "PHY", description: "Physical sciences", isCore: true },
      { name: "Biology", code: "BIO", description: "Life sciences", isCore: true },
    ]

    const newSubjects = defaultSubjects.map((subject, index) => ({
      ...subject,
      id: `default-${Date.now()}-${index}`,
      color: colors[(subjects.length + index) % colors.length],
      lessonsPerWeek: subject.isCore ? 3 : 2,
    }))

    setSubjects([...subjects, ...newSubjects])
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-balance">Subjects Management</h1>
          <p className="text-muted-foreground">Manage your school's subjects and curriculum.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={addDefaultSubjects}>
            Add Default Subjects
          </Button>
          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                Add Subject
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Add New Subject</DialogTitle>
                <DialogDescription>Create a new subject for your curriculum.</DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="subjectName">Subject Name *</Label>
                    <Input
                      id="subjectName"
                      placeholder="e.g., Mathematics"
                      value={newSubject.name}
                      onChange={(e) => setNewSubject({ ...newSubject, name: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="subjectCode">Subject Code *</Label>
                    <Input
                      id="subjectCode"
                      placeholder="e.g., MATH"
                      maxLength={5}
                      value={newSubject.code}
                      onChange={(e) => setNewSubject({ ...newSubject, code: e.target.value.toUpperCase() })}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Input
                    id="description"
                    placeholder="Brief description of the subject"
                    value={newSubject.description}
                    onChange={(e) => setNewSubject({ ...newSubject, description: e.target.value })}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="color">Color</Label>
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded border" style={{ backgroundColor: newSubject.color }}></div>
                      <Input
                        id="color"
                        type="color"
                        value={newSubject.color}
                        onChange={(e) => setNewSubject({ ...newSubject, color: e.target.value })}
                        className="w-20 h-8 p-1"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lessonsPerWeek">Lessons per Week</Label>
                    <Input
                      id="lessonsPerWeek"
                      type="number"
                      min="1"
                      max="10"
                      value={newSubject.lessonsPerWeek}
                      onChange={(e) =>
                        setNewSubject({ ...newSubject, lessonsPerWeek: Number.parseInt(e.target.value) })
                      }
                    />
                  </div>
                </div>
                <div className="flex justify-end gap-2">
                  <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={addSubject} disabled={!newSubject.name}>
                    Add Subject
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
            <CardTitle className="text-sm font-medium">Total Subjects</CardTitle>
            <BookOpen className="h-4 w-4 text-chart-1" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{subjects.length}</div>
            <p className="text-xs text-muted-foreground">In curriculum</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Core Subjects</CardTitle>
            <BookOpen className="h-4 w-4 text-chart-2" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{subjects.filter((s) => s.isCore).length}</div>
            <p className="text-xs text-muted-foreground">Required subjects</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Elective Subjects</CardTitle>
            <BookOpen className="h-4 w-4 text-chart-3" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{subjects.filter((s) => !s.isCore).length}</div>
            <p className="text-xs text-muted-foreground">Optional subjects</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Weekly Lessons</CardTitle>
            <BookOpen className="h-4 w-4 text-chart-4" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{subjects.reduce((sum, s) => sum + s.lessonsPerWeek, 0)}</div>
            <p className="text-xs text-muted-foreground">Total per week</p>
          </CardContent>
        </Card>
      </div>

      {/* Subjects Table */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Subjects</CardTitle>
              <CardDescription>Manage your curriculum subjects</CardDescription>
            </div>
            <div className="relative w-64">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search subjects..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {filteredSubjects.length === 0 ? (
            <div className="text-center py-12">
              <BookOpen className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <div className="text-muted-foreground mb-4">
                {searchTerm ? "No subjects found matching your search" : "No subjects configured yet"}
              </div>
              <Button onClick={() => setIsAddDialogOpen(true)}>
                <Plus className="mr-2 h-4 w-4" />
                Add Your First Subject
              </Button>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Subject</TableHead>
                  <TableHead>Code</TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead>Color</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Lessons/Week</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredSubjects.map((subject) => (
                  <TableRow key={subject.id}>
                    <TableCell className="font-medium">{subject.name}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{subject.code}</Badge>
                    </TableCell>
                    <TableCell className="max-w-xs truncate">{subject.description}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded border" style={{ backgroundColor: subject.color }}></div>
                        <span className="text-xs text-muted-foreground">{subject.color}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant={subject.isCore ? "default" : "secondary"}>
                        {subject.isCore ? "Core" : "Elective"}
                      </Badge>
                    </TableCell>
                    <TableCell>{subject.lessonsPerWeek}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Button variant="ghost" size="icon" onClick={() => setEditingSubject(subject)}>
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" onClick={() => deleteSubject(subject.id)}>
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
      {editingSubject && (
        <Dialog open={!!editingSubject} onOpenChange={() => setEditingSubject(null)}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Edit Subject</DialogTitle>
              <DialogDescription>Update subject information and settings.</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="editSubjectName">Subject Name *</Label>
                  <Input
                    id="editSubjectName"
                    value={editingSubject.name}
                    onChange={(e) => setEditingSubject({ ...editingSubject, name: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="editSubjectCode">Subject Code *</Label>
                  <Input
                    id="editSubjectCode"
                    maxLength={5}
                    value={editingSubject.code}
                    onChange={(e) => setEditingSubject({ ...editingSubject, code: e.target.value.toUpperCase() })}
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="editDescription">Description</Label>
                <Input
                  id="editDescription"
                  value={editingSubject.description}
                  onChange={(e) => setEditingSubject({ ...editingSubject, description: e.target.value })}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="editColor">Color</Label>
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded border" style={{ backgroundColor: editingSubject.color }}></div>
                    <Input
                      id="editColor"
                      type="color"
                      value={editingSubject.color}
                      onChange={(e) => setEditingSubject({ ...editingSubject, color: e.target.value })}
                      className="w-20 h-8 p-1"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="editLessonsPerWeek">Lessons per Week</Label>
                  <Input
                    id="editLessonsPerWeek"
                    type="number"
                    min="1"
                    max="10"
                    value={editingSubject.lessonsPerWeek}
                    onChange={(e) =>
                      setEditingSubject({ ...editingSubject, lessonsPerWeek: Number.parseInt(e.target.value) })
                    }
                  />
                </div>
              </div>
              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setEditingSubject(null)}>
                  Cancel
                </Button>
                <Button onClick={() => updateSubject(editingSubject)}>Update Subject</Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  )
}
