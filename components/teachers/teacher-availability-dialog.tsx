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
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

interface TeacherAvailabilityDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  teacher?: any
  onClose: () => void
}

const timeSlots = ["8:00 AM", "9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "1:00 PM"]

const days = ["Mon", "Tue", "Wed", "Thu", "Fri"]

export function TeacherAvailabilityDialog({ open, onOpenChange, teacher, onClose }: TeacherAvailabilityDialogProps) {
  const [unavailableSlots, setUnavailableSlots] = useState<Set<string>>(
    new Set([
      "Mon-12:00 PM",
      "Mon-1:00 PM",
      "Tue-12:00 PM",
      "Tue-1:00 PM",
      "Wed-12:00 PM",
      "Wed-1:00 PM",
      "Thu-12:00 PM",
      "Thu-1:00 PM",
      "Fri-12:00 PM",
      "Fri-1:00 PM",
    ]),
  )
  const [preferableSlots, setPreferableSlots] = useState<Set<string>>(new Set())

  const toggleUnavailable = (slotId: string) => {
    const newSlots = new Set(unavailableSlots)
    if (newSlots.has(slotId)) {
      newSlots.delete(slotId)
    } else {
      newSlots.add(slotId)
      // Remove from preferable if adding to unavailable
      const newPreferable = new Set(preferableSlots)
      newPreferable.delete(slotId)
      setPreferableSlots(newPreferable)
    }
    setUnavailableSlots(newSlots)
  }

  const togglePreferable = (slotId: string) => {
    const newSlots = new Set(preferableSlots)
    if (newSlots.has(slotId)) {
      newSlots.delete(slotId)
    } else {
      newSlots.add(slotId)
      // Remove from unavailable if adding to preferable
      const newUnavailable = new Set(unavailableSlots)
      newUnavailable.delete(slotId)
      setUnavailableSlots(newUnavailable)
    }
    setPreferableSlots(newSlots)
  }

  const handleSave = () => {
    // TODO: Implement save logic
    console.log("Saving availability:", { unavailableSlots, preferableSlots })
    onClose()
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[800px]">
        <DialogHeader>
          <DialogTitle>Teacher Availability - {teacher?.name}</DialogTitle>
          <DialogDescription>Configure periods of unavailability and preferences for this teacher</DialogDescription>
        </DialogHeader>

        <div className="grid grid-cols-2 gap-6 py-4">
          {/* Periods of unavailability (mandatory) */}
          <div className="space-y-4">
            <div>
              <h3 className="font-medium mb-2">Periods of unavailability (mandatory)</h3>
              <div className="grid gap-2">
                <div className="grid grid-cols-6 gap-1 text-xs">
                  <div></div>
                  {timeSlots.map((time) => (
                    <div key={time} className="text-center p-1 font-medium">
                      {time}
                    </div>
                  ))}
                </div>
                {days.map((day) => (
                  <div key={day} className="grid grid-cols-6 gap-1">
                    <div className="text-sm font-medium p-2">{day}</div>
                    {timeSlots.map((time) => {
                      const slotId = `${day}-${time}`
                      const isUnavailable = unavailableSlots.has(slotId)
                      return (
                        <button
                          key={slotId}
                          onClick={() => toggleUnavailable(slotId)}
                          className={cn(
                            "h-8 rounded border transition-colors",
                            isUnavailable
                              ? "bg-red-500 border-red-600"
                              : "bg-green-100 border-green-200 hover:bg-green-200",
                          )}
                        />
                      )
                    })}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Periods of unavailability (preferable) */}
          <div className="space-y-4">
            <div>
              <h3 className="font-medium mb-2">Periods of unavailability (preferable)</h3>
              <div className="grid gap-2">
                <div className="grid grid-cols-6 gap-1 text-xs">
                  <div></div>
                  {timeSlots.map((time) => (
                    <div key={time} className="text-center p-1 font-medium">
                      {time}
                    </div>
                  ))}
                </div>
                {days.map((day) => (
                  <div key={day} className="grid grid-cols-6 gap-1">
                    <div className="text-sm font-medium p-2">{day}</div>
                    {timeSlots.map((time) => {
                      const slotId = `${day}-${time}`
                      const isPreferable = preferableSlots.has(slotId)
                      return (
                        <button
                          key={slotId}
                          onClick={() => togglePreferable(slotId)}
                          className={cn(
                            "h-8 rounded border transition-colors",
                            isPreferable
                              ? "bg-yellow-400 border-yellow-500"
                              : "bg-green-100 border-green-200 hover:bg-green-200",
                          )}
                        />
                      )
                    })}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center space-x-4 text-sm">
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-green-100 border border-green-200 rounded"></div>
            <span>Available</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-red-500 border border-red-600 rounded"></div>
            <span>Unavailable (mandatory)</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-yellow-400 border border-yellow-500 rounded"></div>
            <span>Unavailable (preferable)</span>
          </div>
          <Badge variant="outline" className="text-xs">
            Hold the SHIFT key for faster selection
          </Badge>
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
