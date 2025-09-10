"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Plus, X } from "lucide-react"

interface ClassesStepProps {
  data: any
  onUpdate: (data: any) => void
  onNext: () => void
  onPrevious: () => void
}

export function ClassesStep({ data, onUpdate, onNext }: ClassesStepProps) {
  const [classes, setClasses] = useState(data.classes || [])
  const [startTime, setStartTime] = useState(data.classStartTime || "08:00")
  const [endTime, setEndTime] = useState(data.classEndTime || "15:00")
  const [latestStart, setLatestStart] = useState(data.latestStart || "09:00")
  const [minLessons, setMinLessons] = useState(data.minLessons || 4)
  const [maxLessons, setMaxLessons] = useState(data.maxLessons || 6)

  // Generate default classes (5A-12H)
  const generateDefaultClasses = () => {
    const defaultClasses = []
    for (let grade = 5; grade <= 12; grade++) {
      for (const section of ["A", "B", "C", "D", "E", "F", "G", "H"]) {
        defaultClasses.push({
          id: `${grade}${section}`,
          name: `${grade}${section}`,
          grade,
          section,
          startTime,
          endTime,
          latestStart,
          minLessons,
          maxLessons,
        })
      }
    }
    return defaultClasses
  }

  const addDefaultClasses = () => {
    const defaultClasses = generateDefaultClasses()
    setClasses(defaultClasses)
  }

  const addClass = () => {
    const newClass = {
      id: Date.now().toString(),
      name: "",
      grade: 5,
      section: "A",
      startTime,
      endTime,
      latestStart,
      minLessons,
      maxLessons,
    }
    setClasses([...classes, newClass])
  }

  const removeClass = (id: string) => {
    setClasses(classes.filter((cls: any) => cls.id !== id))
  }

  const updateClass = (id: string, field: string, value: any) => {
    setClasses(classes.map((cls: any) => (cls.id === id ? { ...cls, [field]: value } : cls)))
  }

  const handleNext = () => {
    onUpdate({
      classes,
      classStartTime: startTime,
      classEndTime: endTime,
      latestStart,
      minLessons,
      maxLessons,
    })
    onNext()
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-balance mb-2">Classes Configuration</h2>
        <p className="text-muted-foreground">Set up your school's classes and their time intervals.</p>
      </div>

      {/* Time Intervals Configuration */}
      <Card>
        <CardHeader>
          <CardTitle>Time Intervals</CardTitle>
          <CardDescription>Default time settings for all classes</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            <div className="space-y-2">
              <Label htmlFor="startTime">Starting Hour *</Label>
              <Input id="startTime" type="time" value={startTime} onChange={(e) => setStartTime(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="endTime">Ending Hour *</Label>
              <Input id="endTime" type="time" value={endTime} onChange={(e) => setEndTime(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="latestStart">Latest Start *</Label>
              <Input
                id="latestStart"
                type="time"
                value={latestStart}
                onChange={(e) => setLatestStart(e.target.value)}
              />
              <p className="text-xs text-muted-foreground">
                If classes can start at any time, fill in with the ending hour - 1 (minus 1).
              </p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="minLessons">Min. Lessons/Day *</Label>
              <Input
                id="minLessons"
                type="number"
                min="1"
                max="12"
                value={minLessons}
                onChange={(e) => setMinLessons(Number.parseInt(e.target.value))}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="maxLessons">Max. Lessons/Day *</Label>
              <Input
                id="maxLessons"
                type="number"
                min="1"
                max="12"
                value={maxLessons}
                onChange={(e) => setMaxLessons(Number.parseInt(e.target.value))}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Classes List */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Classes for this Configuration</CardTitle>
              <CardDescription>Add and manage your school's classes</CardDescription>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" onClick={addDefaultClasses}>
                Add Default Classes (5A-12H)
              </Button>
              <Button onClick={addClass}>
                <Plus className="mr-2 h-4 w-4" />
                Add Class
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {classes.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-muted-foreground mb-4">No classes configured yet</div>
              <Button onClick={addClass}>
                <Plus className="mr-2 h-4 w-4" />
                Add Your First Class
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Header */}
              <div className="grid grid-cols-7 gap-4 text-sm font-medium text-muted-foreground border-b pb-2">
                <div>Class Name</div>
                <div>Start Time</div>
                <div>End Time</div>
                <div>Latest Start</div>
                <div>Min Lessons</div>
                <div>Max Lessons</div>
                <div>Actions</div>
              </div>

              {/* Classes */}
              {classes.map((cls: any) => (
                <div key={cls.id} className="grid grid-cols-7 gap-4 items-center">
                  <Input
                    placeholder="e.g., 5A"
                    value={cls.name}
                    onChange={(e) => updateClass(cls.id, "name", e.target.value)}
                  />
                  <Input
                    type="time"
                    value={cls.startTime}
                    onChange={(e) => updateClass(cls.id, "startTime", e.target.value)}
                  />
                  <Input
                    type="time"
                    value={cls.endTime}
                    onChange={(e) => updateClass(cls.id, "endTime", e.target.value)}
                  />
                  <Input
                    type="time"
                    value={cls.latestStart}
                    onChange={(e) => updateClass(cls.id, "latestStart", e.target.value)}
                  />
                  <Input
                    type="number"
                    min="1"
                    max="12"
                    value={cls.minLessons}
                    onChange={(e) => updateClass(cls.id, "minLessons", Number.parseInt(e.target.value))}
                  />
                  <Input
                    type="number"
                    min="1"
                    max="12"
                    value={cls.maxLessons}
                    onChange={(e) => updateClass(cls.id, "maxLessons", Number.parseInt(e.target.value))}
                  />
                  <Button variant="ghost" size="icon" onClick={() => removeClass(cls.id)}>
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              ))}

              <div className="text-sm text-muted-foreground">
                {classes.length} class{classes.length !== 1 ? "es" : ""} configured
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <div className="flex justify-end">
        <Button onClick={handleNext} disabled={classes.length === 0} size="lg">
          Continue to Divisions
        </Button>
      </div>
    </div>
  )
}
