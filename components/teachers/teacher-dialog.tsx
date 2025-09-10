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

interface TeacherDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  teacher?: any
  onClose: () => void
}

export function TeacherDialog({ open, onOpenChange, teacher, onClose }: TeacherDialogProps) {
  const [formData, setFormData] = useState({
    name: teacher?.name || "",
    email: teacher?.email || "",
    subjects: teacher?.subjects || [],
    minWorkingDays: teacher?.minWorkingDays || 1,
    maxWorkingDays: teacher?.maxWorkingDays || 5,
    maxHoursPerDay: teacher?.maxHoursPerDay || 8,
    lessonsGroupedByShifts: teacher?.lessonsGroupedByShifts || false,
  })

  const handleSave = () => {
    // TODO: Implement save logic
    console.log("Saving teacher:", formData)
    onClose()
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>{teacher ? "Edit Teacher" : "Add New Teacher"}</DialogTitle>
          <DialogDescription>Configure teacher information and working constraints</DialogDescription>
        </DialogHeader>

        <div className="grid gap-4 py-4">
          <div className="grid gap-2">
            <Label htmlFor="name">Teacher name *</Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="Emily Baker"
            />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="email">Email address</Label>
            <Input
              id="email"
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="emily.baker@school.edu"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-2">
              <Label htmlFor="minDays">Min. working days *</Label>
              <Select
                value={formData.minWorkingDays.toString()}
                onValueChange={(value) => setFormData({ ...formData, minWorkingDays: Number.parseInt(value) })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {[1, 2, 3, 4, 5].map((day) => (
                    <SelectItem key={day} value={day.toString()}>
                      {day}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="grid gap-2">
              <Label htmlFor="maxDays">Max. working days *</Label>
              <Select
                value={formData.maxWorkingDays.toString()}
                onValueChange={(value) => setFormData({ ...formData, maxWorkingDays: Number.parseInt(value) })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {[1, 2, 3, 4, 5].map((day) => (
                    <SelectItem key={day} value={day.toString()}>
                      {day}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid gap-2">
            <Label htmlFor="maxHours">Max. hours/day</Label>
            <Select
              value={formData.maxHoursPerDay.toString()}
              onValueChange={(value) => setFormData({ ...formData, maxHoursPerDay: Number.parseInt(value) })}
            >
              <SelectTrigger>
                <SelectValue placeholder="Fill in only if the teacher has such a preference" />
              </SelectTrigger>
              <SelectContent>
                {[4, 5, 6, 7, 8].map((hour) => (
                  <SelectItem key={hour} value={hour.toString()}>
                    {hour} hours
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center space-x-2">
            <Checkbox
              id="groupedShifts"
              checked={formData.lessonsGroupedByShifts}
              onCheckedChange={(checked) => setFormData({ ...formData, lessonsGroupedByShifts: checked as boolean })}
            />
            <Label htmlFor="groupedShifts">Lessons grouped by shifts</Label>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleSave} className="bg-pastel-blue hover:bg-pastel-blue/90">
            Save
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
