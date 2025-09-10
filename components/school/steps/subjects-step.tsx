"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Plus, Search, Edit, Trash2 } from "lucide-react"

interface SubjectsStepProps {
  data: any
  onUpdate: (data: any) => void
  onNext: () => void
  onPrevious: () => void
}

export function SubjectsStep({ data, onUpdate, onNext }: SubjectsStepProps) {
  const [subjects, setSubjects] = useState(data.subjects || [])
  const [searchTerm, setSearchTerm] = useState("")
  const [isQuickAddOpen, setIsQuickAddOpen] = useState(false)
  const [newSubjectName, setNewSubjectName] = useState("")

  const colors = [
    "#A7D3E0", // Pastel Blue
    "#B2E0B2", // Pastel Green
    "#FFABAB", // Pastel Pink
    "#FDD835", // Pastel Yellow
    "#D1C4E9", // Pastel Purple
    "#FFCC80", // Pastel Orange
  ]

  const addSubject = (name: string, code?: string) => {
    const subjectCode = code || name.substring(0, 4).toUpperCase()
    const newSubject = {
      id: Date.now().toString(),
      name,
      code: subjectCode,
      color: colors[subjects.length % colors.length],
    }
    setSubjects([...subjects, newSubject])
  }

  const quickAdd = () => {
    if (newSubjectName.trim()) {
      addSubject(newSubjectName.trim())
      setNewSubjectName("")
      setIsQuickAddOpen(false)
    }
  }

  const removeSubject = (id: string) => {
    setSubjects(subjects.filter((subject: any) => subject.id !== id))
  }

  const updateSubject = (id: string, field: string, value: string) => {
    setSubjects(subjects.map((subject: any) => (subject.id === id ? { ...subject, [field]: value } : subject)))
  }

  const addDefaultSubjects = () => {
    const defaultSubjects = [
      { name: "Mathematics", code: "MATH" },
      { name: "English", code: "ENG" },
      { name: "Science", code: "SCI" },
      { name: "History", code: "HIS" },
      { name: "Geography", code: "GEO" },
      { name: "Physical Education", code: "PE" },
      { name: "Art", code: "ART" },
      { name: "Music", code: "MUS" },
      { name: "Technology", code: "TECH" },
      { name: "Chemistry", code: "CHEM" },
      { name: "Physics", code: "PHY" },
      { name: "Biology", code: "BIO" },
    ]

    defaultSubjects.forEach((subject) => {
      addSubject(subject.name, subject.code)
    })
  }

  const filteredSubjects = subjects.filter((subject: any) =>
    subject.name.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const handleNext = () => {
    onUpdate({ subjects })
    onNext()
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-balance mb-2">Subjects</h2>
        <p className="text-muted-foreground">Configure the subjects taught in your school.</p>
      </div>

      {subjects.length === 0 ? (
        // Empty state
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-16">
            <div className="w-32 h-32 bg-muted rounded-lg flex items-center justify-center mb-6">
              <div className="w-16 h-16 bg-chart-4 rounded-lg flex items-center justify-center">
                <div className="w-8 h-8 bg-background rounded"></div>
              </div>
            </div>
            <h3 className="text-lg font-semibold mb-2">You have not added any subject yet</h3>
            <div className="flex gap-2">
              <Dialog open={isQuickAddOpen} onOpenChange={setIsQuickAddOpen}>
                <DialogTrigger asChild>
                  <Button>
                    <Plus className="mr-2 h-4 w-4" />
                    Quick add
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Quick add</DialogTitle>
                    <DialogDescription>
                      <div className="bg-chart-1 text-chart-1-foreground p-3 rounded-lg mb-4">
                        <div className="flex items-center">
                          <div className="w-4 h-4 bg-background rounded-full mr-2"></div>
                          <span className="font-medium">Advice</span>
                        </div>
                        <p className="mt-2 text-sm">The subject name must have a maximum of 5 characters.</p>
                      </div>
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="subjectName">New subject...</Label>
                      <Input
                        id="subjectName"
                        placeholder="New subject..."
                        value={newSubjectName}
                        onChange={(e) => setNewSubjectName(e.target.value)}
                        maxLength={50}
                      />
                      <p className="text-xs text-muted-foreground">Use the ENTER key to add</p>
                    </div>
                    <div className="flex justify-end gap-2">
                      <Button variant="outline" onClick={() => setIsQuickAddOpen(false)}>
                        Close
                      </Button>
                      <Button onClick={quickAdd} disabled={!newSubjectName.trim()}>
                        Add
                      </Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
              <Button variant="outline" onClick={addDefaultSubjects}>
                <Plus className="mr-2 h-4 w-4" />
                New subject
              </Button>
            </div>
          </CardContent>
        </Card>
      ) : (
        // Subjects list
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Subjects</CardTitle>
                <CardDescription>Manage your school subjects</CardDescription>
              </div>
              <div className="flex gap-2">
                <Dialog open={isQuickAddOpen} onOpenChange={setIsQuickAddOpen}>
                  <DialogTrigger asChild>
                    <Button>
                      <Plus className="mr-2 h-4 w-4" />
                      Quick add
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Quick add</DialogTitle>
                      <DialogDescription>
                        <div className="bg-chart-1 text-chart-1-foreground p-3 rounded-lg mb-4">
                          <div className="flex items-center">
                            <div className="w-4 h-4 bg-background rounded-full mr-2"></div>
                            <span className="font-medium">Advice</span>
                          </div>
                          <p className="mt-2 text-sm">The subject name must have a maximum of 5 characters.</p>
                        </div>
                      </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label htmlFor="subjectName">New subject...</Label>
                        <Input
                          id="subjectName"
                          placeholder="New subject..."
                          value={newSubjectName}
                          onChange={(e) => setNewSubjectName(e.target.value)}
                          maxLength={50}
                        />
                        <p className="text-xs text-muted-foreground">Use the ENTER key to add</p>
                      </div>
                      <div className="flex justify-end gap-2">
                        <Button variant="outline" onClick={() => setIsQuickAddOpen(false)}>
                          Close
                        </Button>
                        <Button onClick={quickAdd} disabled={!newSubjectName.trim()}>
                          Add
                        </Button>
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>
                <Button variant="outline" onClick={() => addSubject("New Subject")}>
                  <Plus className="mr-2 h-4 w-4" />
                  New subject
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Subject name..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>

            {/* Subjects Table */}
            <div className="space-y-4">
              <div className="grid grid-cols-4 gap-4 text-sm font-medium text-muted-foreground border-b pb-2">
                <div>Subject</div>
                <div>Code</div>
                <div>Color</div>
                <div>Actions</div>
              </div>

              {filteredSubjects.map((subject: any) => (
                <div key={subject.id} className="grid grid-cols-4 gap-4 items-center">
                  <Input
                    value={subject.name}
                    onChange={(e) => updateSubject(subject.id, "name", e.target.value)}
                    placeholder="Subject name"
                  />
                  <Input
                    value={subject.code}
                    onChange={(e) => updateSubject(subject.id, "code", e.target.value)}
                    placeholder="CODE"
                    maxLength={5}
                  />
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded border" style={{ backgroundColor: subject.color }}></div>
                    <Input
                      type="color"
                      value={subject.color}
                      onChange={(e) => updateSubject(subject.id, "color", e.target.value)}
                      className="w-16 h-8 p-1 border rounded"
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="ghost" size="icon">
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" onClick={() => removeSubject(subject.id)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between text-sm text-muted-foreground">
              <span>
                1-{filteredSubjects.length} din {subjects.length}
              </span>
              <div className="flex items-center gap-2">
                <span>Items/page</span>
                <Badge variant="outline">10</Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="flex justify-between">
        <Button variant="outline" onClick={() => window.history.back()}>
          Previous step
        </Button>
        <Button onClick={handleNext} size="lg">
          Continue to Teachers
        </Button>
      </div>
    </div>
  )
}
