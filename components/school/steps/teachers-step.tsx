"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Plus, Search, Edit, Trash2 } from "lucide-react"

interface TeachersStepProps {
  data: any
  onUpdate: (data: any) => void
  onNext: () => void
  onPrevious: () => void
}

export function TeachersStep({ data, onUpdate, onNext }: TeachersStepProps) {
  const [teachers, setTeachers] = useState(data.teachers || [])
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedTeacher, setSelectedTeacher] = useState<any>(null)

  const timeSlots = ["8:00 AM", "9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "1:00 PM"]
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri"]

  const addTeacher = () => {
    const newTeacher = {
      id: Date.now().toString(),
      name: "",
      email: "",
      minWorkingDays: 1,
      maxWorkingDays: 5,
      maxHoursPerDay: null,
      lessonsGrouped: false,
      unavailableMandatory: [], // Array of {day, period} objects
      unavailablePreferred: [], // Array of {day, period} objects
    }
    setTeachers([...teachers, newTeacher])
    setSelectedTeacher(newTeacher)
  }

  const removeTeacher = (id: string) => {
    setTeachers(teachers.filter((teacher: any) => teacher.id !== id))
    if (selectedTeacher?.id === id) {
      setSelectedTeacher(null)
    }
  }

  const updateTeacher = (id: string, field: string, value: any) => {
    const updatedTeachers = teachers.map((teacher: any) =>
      teacher.id === id ? { ...teacher, [field]: value } : teacher,
    )
    setTeachers(updatedTeachers)

    if (selectedTeacher?.id === id) {
      setSelectedTeacher({ ...selectedTeacher, [field]: value })
    }
  }

  const toggleAvailability = (teacherId: string, day: string, period: string, type: "mandatory" | "preferred") => {
    const teacher = teachers.find((t: any) => t.id === teacherId)
    if (!teacher) return

    const fieldName = type === "mandatory" ? "unavailableMandatory" : "unavailablePreferred"
    const currentUnavailable = teacher[fieldName] || []
    const slotKey = `${day}-${period}`

    const isCurrentlyUnavailable = currentUnavailable.some((slot: any) => slot.day === day && slot.period === period)

    let newUnavailable
    if (isCurrentlyUnavailable) {
      // Remove from unavailable
      newUnavailable = currentUnavailable.filter((slot: any) => !(slot.day === day && slot.period === period))
    } else {
      // Add to unavailable
      newUnavailable = [...currentUnavailable, { day, period }]
    }

    updateTeacher(teacherId, fieldName, newUnavailable)
  }

  const getSlotStatus = (teacher: any, day: string, period: string) => {
    const mandatoryUnavailable = teacher.unavailableMandatory?.some(
      (slot: any) => slot.day === day && slot.period === period,
    )
    const preferredUnavailable = teacher.unavailablePreferred?.some(
      (slot: any) => slot.day === day && slot.period === period,
    )

    if (mandatoryUnavailable) return "mandatory"
    if (preferredUnavailable) return "preferred"
    return "available"
  }

  const filteredTeachers = teachers.filter((teacher: any) =>
    teacher.name.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const handleNext = () => {
    onUpdate({ teachers })
    onNext()
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-balance mb-2">Teachers</h2>
        <p className="text-muted-foreground">Add teachers and configure their availability and preferences.</p>
      </div>

      {teachers.length === 0 ? (
        // Empty state
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-16">
            <div className="w-32 h-32 bg-muted rounded-lg flex items-center justify-center mb-6">
              <div className="w-16 h-16 bg-chart-2 rounded-lg flex items-center justify-center">
                <div className="w-8 h-8 bg-background rounded"></div>
              </div>
            </div>
            <h3 className="text-lg font-semibold mb-2">You have not yet added any teachers.</h3>
            <div className="flex gap-2">
              <Button onClick={addTeacher}>
                <Plus className="mr-2 h-4 w-4" />
                Quick add
              </Button>
              <Button variant="outline" onClick={addTeacher}>
                <Plus className="mr-2 h-4 w-4" />
                New teacher
              </Button>
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Teachers List */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Teachers</CardTitle>
                  <CardDescription>Manage your school teachers</CardDescription>
                </div>
                <div className="flex gap-2">
                  <Button onClick={addTeacher}>
                    <Plus className="mr-2 h-4 w-4" />
                    Quick add
                  </Button>
                  <Button variant="outline" onClick={addTeacher}>
                    <Plus className="mr-2 h-4 w-4" />
                    New teacher
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Teacher name..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>

              {/* Teachers Table */}
              <div className="space-y-4">
                <div className="grid grid-cols-6 gap-2 text-xs font-medium text-muted-foreground border-b pb-2">
                  <div>Name</div>
                  <div>Min Days</div>
                  <div>Max Days</div>
                  <div>Max Hours</div>
                  <div>Unavailability</div>
                  <div>Actions</div>
                </div>

                {filteredTeachers.map((teacher: any) => (
                  <div
                    key={teacher.id}
                    className={`grid grid-cols-6 gap-2 items-center p-2 rounded cursor-pointer ${
                      selectedTeacher?.id === teacher.id ? "bg-muted" : "hover:bg-muted/50"
                    }`}
                    onClick={() => setSelectedTeacher(teacher)}
                  >
                    <div className="font-medium text-sm">{teacher.name || "Unnamed Teacher"}</div>
                    <div className="text-sm">{teacher.minWorkingDays}</div>
                    <div className="text-sm">{teacher.maxWorkingDays}</div>
                    <div className="text-sm">{teacher.maxHoursPerDay || "-"}</div>
                    <div className="flex items-center">
                      <Checkbox checked={teacher.unavailableMandatory?.length > 0} />
                    </div>
                    <div className="flex items-center gap-1">
                      <Button variant="ghost" size="icon" className="h-6 w-6">
                        <Edit className="h-3 w-3" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-6 w-6"
                        onClick={(e) => {
                          e.stopPropagation()
                          removeTeacher(teacher.id)
                        }}
                      >
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="text-sm text-muted-foreground">
                1-{filteredTeachers.length} din {teachers.length}
              </div>
            </CardContent>
          </Card>

          {/* Teacher Details */}
          {selectedTeacher ? (
            <Card>
              <CardHeader>
                <CardTitle>Teacher Details</CardTitle>
                <CardDescription>Configure teacher information and availability</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Basic Info */}
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="teacherName">Teacher name *</Label>
                    <Input
                      id="teacherName"
                      placeholder="Emily Baker"
                      value={selectedTeacher.name}
                      onChange={(e) => updateTeacher(selectedTeacher.id, "name", e.target.value)}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Min. working days *</Label>
                      <Select
                        value={selectedTeacher.minWorkingDays.toString()}
                        onValueChange={(value) =>
                          updateTeacher(selectedTeacher.id, "minWorkingDays", Number.parseInt(value))
                        }
                      >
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
                    </div>
                    <div className="space-y-2">
                      <Label>Max. working days *</Label>
                      <Select
                        value={selectedTeacher.maxWorkingDays.toString()}
                        onValueChange={(value) =>
                          updateTeacher(selectedTeacher.id, "maxWorkingDays", Number.parseInt(value))
                        }
                      >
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
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Max. hours/day</Label>
                      <Select
                        value={selectedTeacher.maxHoursPerDay?.toString() || "0"}
                        onValueChange={(value) =>
                          updateTeacher(selectedTeacher.id, "maxHoursPerDay", value ? Number.parseInt(value) : null)
                        }
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="No limit" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="0">No limit</SelectItem>
                          {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                            <SelectItem key={num} value={num.toString()}>
                              {num}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="flex items-center space-x-2 pt-6">
                      <Checkbox
                        id="lessonsGrouped"
                        checked={selectedTeacher.lessonsGrouped}
                        onCheckedChange={(checked) => updateTeacher(selectedTeacher.id, "lessonsGrouped", checked)}
                      />
                      <Label htmlFor="lessonsGrouped" className="text-sm">
                        Lessons grouped by shifts
                      </Label>
                    </div>
                  </div>
                </div>

                {/* Availability Grid */}
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium mb-2">Periods of unavailability (mandatory)</h4>
                    <div className="grid grid-cols-6 gap-1 text-xs">
                      <div></div>
                      {timeSlots.map((time) => (
                        <div key={time} className="text-center font-medium p-1">
                          {time}
                        </div>
                      ))}
                      {days.map((day) => (
                        <div key={`mandatory-${day}`} className="contents">
                          <div className="font-medium p-1">{day}</div>
                          {timeSlots.map((time) => {
                            const status = getSlotStatus(selectedTeacher, day, time)
                            return (
                              <button
                                key={`${day}-${time}`}
                                className={`h-8 border rounded ${
                                  status === "mandatory" ? "bg-destructive" : "bg-chart-1"
                                }`}
                                onClick={() => toggleAvailability(selectedTeacher.id, day, time, "mandatory")}
                              />
                            )
                          })}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium mb-2">Periods of unavailability (preferable)</h4>
                    <div className="grid grid-cols-6 gap-1 text-xs">
                      <div></div>
                      {timeSlots.map((time) => (
                        <div key={time} className="text-center font-medium p-1">
                          {time}
                        </div>
                      ))}
                      {days.map((day) => (
                        <div key={`preferred-${day}`} className="contents">
                          <div className="font-medium p-1">{day}</div>
                          {timeSlots.map((time) => {
                            const status = getSlotStatus(selectedTeacher, day, time)
                            return (
                              <button
                                key={`${day}-${time}`}
                                className={`h-8 border rounded ${
                                  status === "preferred" ? "bg-secondary" : "bg-chart-1"
                                }`}
                                onClick={() => toggleAvailability(selectedTeacher.id, day, time, "preferred")}
                              />
                            )
                          })}
                        </div>
                      ))}
                    </div>
                    <p className="text-xs text-muted-foreground mt-2">Hold the SHIFT key for faster selection.</p>
                  </div>
                </div>

                <div className="flex justify-between">
                  <Button variant="outline">Back</Button>
                  <Button>Save</Button>
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card>
              <CardContent className="flex items-center justify-center py-16">
                <div className="text-center">
                  <div className="text-muted-foreground mb-2">Select a teacher to configure</div>
                  <p className="text-sm text-muted-foreground">
                    Click on a teacher from the list to edit their details and availability.
                  </p>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      )}

      <div className="flex justify-end">
        <Button onClick={handleNext} size="lg">
          Continue to Lessons
        </Button>
      </div>
    </div>
  )
}
