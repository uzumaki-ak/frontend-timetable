"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"

interface SchoolConfigStepProps {
  data: any
  onUpdate: (data: any) => void
  onNext: () => void
  onPrevious: () => void
}

export function SchoolConfigStep({ data, onUpdate, onNext }: SchoolConfigStepProps) {
  const [schoolName, setSchoolName] = useState(data.schoolName || "")
  const [hasMultipleBuildings, setHasMultipleBuildings] = useState(data.hasMultipleBuildings || false)
  const [startingTime, setStartingTime] = useState(data.startingTime || "08:00")
  const [periodsPerDay, setPeriodsPerDay] = useState(data.periodsPerDay || 6)
  const [defaultLessonDuration, setDefaultLessonDuration] = useState(data.defaultLessonDuration || 50)
  const [defaultBreakDuration, setDefaultBreakDuration] = useState(data.defaultBreakDuration || 10)

  // Generate periods based on configuration
  const generatePeriods = () => {
    const periods = []
    const currentTime = new Date(`2000-01-01T${startingTime}:00`)

    for (let i = 0; i < periodsPerDay; i++) {
      const startTime = currentTime.toTimeString().slice(0, 5)
      currentTime.setMinutes(currentTime.getMinutes() + defaultLessonDuration)
      const endTime = currentTime.toTimeString().slice(0, 5)

      periods.push({
        period: i + 1,
        startTime,
        endTime,
        type: "lesson",
      })

      // Add break after lesson (except last period)
      if (i < periodsPerDay - 1) {
        const breakStart = currentTime.toTimeString().slice(0, 5)
        currentTime.setMinutes(currentTime.getMinutes() + defaultBreakDuration)
        const breakEnd = currentTime.toTimeString().slice(0, 5)

        periods.push({
          period: `Break ${i + 1}`,
          startTime: breakStart,
          endTime: breakEnd,
          type: "break",
        })
      }
    }

    return periods
  }

  const periods = generatePeriods()

  const handleNext = () => {
    onUpdate({
      schoolName,
      hasMultipleBuildings,
      startingTime,
      periodsPerDay,
      defaultLessonDuration,
      defaultBreakDuration,
      periods,
    })
    onNext()
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-balance mb-2">School Configuration</h2>
        <p className="text-muted-foreground">Set up your school's basic information and time periods.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* School Information */}
        <Card>
          <CardHeader>
            <CardTitle>School Information</CardTitle>
            <CardDescription>Basic details about your school</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="schoolName">School Name *</Label>
              <Input
                id="schoolName"
                placeholder="Enter school name"
                value={schoolName}
                onChange={(e) => setSchoolName(e.target.value)}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>Multiple Buildings</Label>
                <p className="text-sm text-muted-foreground">Does your school have more than one building?</p>
              </div>
              <Switch checked={hasMultipleBuildings} onCheckedChange={setHasMultipleBuildings} />
            </div>
          </CardContent>
        </Card>

        {/* Time Configuration */}
        <Card>
          <CardHeader>
            <CardTitle>Time Configuration</CardTitle>
            <CardDescription>Set up your school's daily schedule</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="startingTime">Starting Time *</Label>
                <Input
                  id="startingTime"
                  type="time"
                  value={startingTime}
                  onChange={(e) => setStartingTime(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="periodsPerDay">Periods per Day *</Label>
                <Input
                  id="periodsPerDay"
                  type="number"
                  min="1"
                  max="12"
                  value={periodsPerDay}
                  onChange={(e) => setPeriodsPerDay(Number.parseInt(e.target.value))}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="lessonDuration">Default Lesson Duration (minutes) *</Label>
                <Input
                  id="lessonDuration"
                  type="number"
                  min="30"
                  max="120"
                  value={defaultLessonDuration}
                  onChange={(e) => setDefaultLessonDuration(Number.parseInt(e.target.value))}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="breakDuration">Default Break Duration (minutes)</Label>
                <Input
                  id="breakDuration"
                  type="number"
                  min="5"
                  max="60"
                  value={defaultBreakDuration}
                  onChange={(e) => setDefaultBreakDuration(Number.parseInt(e.target.value))}
                />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Generated Periods Preview */}
      <Card>
        <CardHeader>
          <CardTitle>Generated Schedule Preview</CardTitle>
          <CardDescription>Preview of your daily schedule based on the configuration above</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {periods.map((period, index) => (
              <div
                key={index}
                className={`p-3 rounded-lg border text-center ${
                  period.type === "lesson" ? "bg-chart-1 border-chart-1" : "bg-chart-2 border-chart-2"
                }`}
              >
                <div className="font-medium text-sm">{period.period}</div>
                <div className="text-xs text-muted-foreground">
                  {period.startTime} - {period.endTime}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 flex items-center gap-4 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-chart-1 rounded"></div>
              <span>Lesson</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-chart-2 rounded"></div>
              <span>Break</span>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end">
        <Button onClick={handleNext} disabled={!schoolName} size="lg">
          Continue to Classes
        </Button>
      </div>
    </div>
  )
}
