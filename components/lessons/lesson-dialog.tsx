"use client"

import { useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"

interface LessonDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  lesson?: any
  onClose: () => void
}

export function LessonDialog({ open, onOpenChange, lesson, onClose }: LessonDialogProps) {
  const [formData, setFormData] = useState({
    teacher: lesson?.teacher || "",
    subject: lesson?.subject || "",
    class: lesson?.class || "",
    building: lesson?.building || "School",
    division: lesson?.division || "Whole class",
    lessonsPerWeek: lesson?.lessonsPerWeek || 1,
    minDaysPerWeek: lesson?.minDaysPerWeek || "",
    maxDaysPerWeek: lesson?.maxDaysPerWeek || "",
    maxLessonsPerDay: lesson?.maxLessonsPerDay || "",
    importance: lesson?.importance || "Default",
    rooms: lesson?.rooms || "Default",
    everyTwoWeeks: lesson?.everyTwoWeeks || false,
  })

  const handleSave = () => {
    // TODO: Implement save logic
    console.log("Saving lesson:", formData)
    onClose()
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>{lesson ? "Edit Lesson" : "Add Lessons"}</DialogTitle>
          <DialogDescription>Configure lesson assignments and scheduling preferences</DialogDescription>
        </DialogHeader>

        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-2">
              <Label htmlFor="teacher">Teacher *</Label>
              <Select value={formData.teacher} onValueChange={(value) => setFormData({ ...formData, teacher: value })}>
                <SelectTrigger>
                  <SelectValue placeholder="Select teacher" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Emily Baker">Emily Baker</SelectItem>
                  <SelectItem value="Barbara Robinson">Barbara Robinson</SelectItem>
                  <SelectItem value="Charles Underwood">Charles Underwood</SelectItem>
                  <SelectItem value="Christopher Smith">Christopher Smith</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="subject">Subject *</Label>
              <Select value={formData.subject} onValueChange={(value) => setFormData({ ...formData, subject: value })}>
                <SelectTrigger>
                  <SelectValue placeholder="Select subject" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="MATH">Mathematics</SelectItem>
                  <SelectItem value="ENG">English</SelectItem>
                  <SelectItem value="CHEM">Chemistry</SelectItem>
                  <SelectItem value="ELEC">Electronics</SelectItem>
                  <SelectItem value="CIV">Civics</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div className="grid gap-2">
              <Label htmlFor="class">Class/classes *</Label>
              <Select value={formData.class} onValueChange={(value) => setFormData({ ...formData, class: value })}>
                <SelectTrigger>
                  <SelectValue placeholder="Select class" />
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
            </div>

            <div className="grid gap-2">
              <Label htmlFor="building">Building *</Label>
              <Select
                value={formData.building}
                onValueChange={(value) => setFormData({ ...formData, building: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="School">School</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="division">Division *</Label>
              <Select
                value={formData.division}
                onValueChange={(value) => setFormData({ ...formData, division: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Whole class">Whole class</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div className="grid gap-2">
              <Label htmlFor="lessonsPerWeek">Lessons/week *</Label>
              <Input
                id="lessonsPerWeek"
                type="number"
                min="1"
                value={formData.lessonsPerWeek}
                onChange={(e) => setFormData({ ...formData, lessonsPerWeek: Number.parseInt(e.target.value) || 1 })}
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="importance">Importance *</Label>
              <Select
                value={formData.importance}
                onValueChange={(value) => setFormData({ ...formData, importance: value })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Default">Default</SelectItem>
                  <SelectItem value="Important">Important</SelectItem>
                  <SelectItem value="Less important">Less important</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="rooms">Rooms</Label>
              <Input
                id="rooms"
                value={formData.rooms}
                onChange={(e) => setFormData({ ...formData, rooms: e.target.value })}
                placeholder="Default"
              />
              <p className="text-xs text-muted-foreground">The list of available rooms</p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div className="grid gap-2">
              <Label htmlFor="minDays">Min. days/week</Label>
              <Select
                value={formData.minDaysPerWeek}
                onValueChange={(value) => setFormData({ ...formData, minDaysPerWeek: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select" />
                </SelectTrigger>
                <SelectContent>
                  {[1, 2, 3, 4, 5].map((day) => (
                    <SelectItem key={day} value={day.toString()}>
                      {day}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <p className="text-xs text-muted-foreground">
                The minimum number of days on which the lessons will be scheduled (optional)
              </p>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="maxDays">Max. days/week</Label>
              <Select
                value={formData.maxDaysPerWeek}
                onValueChange={(value) => setFormData({ ...formData, maxDaysPerWeek: value })}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select" />
                </SelectTrigger>
                <SelectContent>
                  {[1, 2, 3, 4, 5].map((day) => (
                    <SelectItem key={day} value={day.toString()}>
                      {day}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <p className="text-xs text-muted-foreground">
                The maximum number of days on which the lessons will be scheduled (optional)
              </p>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="maxLessons">Max. lessons/day</Label>
              <Input
                id="maxLessons"
                type="number"
                min="1"
                value={formData.maxLessonsPerDay}
                onChange={(e) => setFormData({ ...formData, maxLessonsPerDay: e.target.value })}
                placeholder="Enter number"
              />
              <p className="text-xs text-muted-foreground">Maximum number of lessons per day (optional)</p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <Checkbox
              id="everyTwoWeeks"
              checked={formData.everyTwoWeeks}
              onCheckedChange={(checked) => setFormData({ ...formData, everyTwoWeeks: checked as boolean })}
            />
            <Label htmlFor="everyTwoWeeks">Once every two weeks</Label>
          </div>

          <div className="flex items-center space-x-2 pt-4">
            <Button variant="outline" size="sm" className="text-blue-600 bg-transparent">
              Periods of unavailability
            </Button>
            <Button variant="outline" size="sm" className="text-red-600 bg-transparent">
              Delete
            </Button>
            <Button variant="outline" size="sm" className="text-blue-600 bg-transparent">
              Clone
            </Button>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Back
          </Button>
          <Button onClick={handleSave} className="bg-pastel-blue hover:bg-pastel-blue/90">
            Save
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
