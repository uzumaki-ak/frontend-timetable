"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { HelpCircle, Edit } from "lucide-react"

interface TimetableConstraintsStepProps {
  data: any
  onUpdate: (data: any) => void
  onNext: () => void
  onPrevious: () => void
}

const defaultRules = [
  {
    id: "commute-time",
    name: "Commute time",
    description: "Ensures adequate time between classes in different locations",
    importance: "Important",
    active: false,
  },
  {
    id: "minimize-working-days",
    name: "Minimize working days for teachers",
    description: "Reduces the number of days teachers need to work",
    importance: "Less important",
    active: true,
  },
  {
    id: "lessons-grouped-building",
    name: "Lessons grouped by building",
    description: "Groups lessons in the same building together",
    importance: "Less important",
    active: true,
  },
  {
    id: "uniform-distribution",
    name: "Uniform distribution of lessons across days",
    description: "Spreads lessons evenly throughout the week",
    importance: "Important",
    active: true,
  },
  {
    id: "minimize-teacher-gaps",
    name: "Minimize teachers gaps",
    description: "Reduces free periods between teacher's lessons",
    importance: "Less important",
    active: true,
  },
  {
    id: "early-placement",
    name: "Early placement of important lessons",
    description: "Schedules important subjects earlier in the day",
    importance: "Important",
    active: true,
  },
  {
    id: "consecutive-identical",
    name: "Consecutive identical lessons",
    description: "Allows or prevents back-to-back identical lessons",
    importance: "Important",
    active: true,
  },
  {
    id: "no-3-identical",
    name: "No 3 identical lessons in the same day",
    description: "Prevents having 3 or more of the same subject per day",
    importance: "Important",
    active: true,
  },
  {
    id: "3-days-per-week",
    name: "At least 3 days per week for important high-frequency lessons",
    description: "Ensures important subjects are spread across multiple days",
    importance: "Important",
    active: true,
  },
]

export function TimetableConstraintsStep({ data, onUpdate, onNext }: TimetableConstraintsStepProps) {
  const [rules, setRules] = useState(data.timetableRules || defaultRules)
  const [isGenerateDialogOpen, setIsGenerateDialogOpen] = useState(false)
  const [generationTime, setGenerationTime] = useState("1")

  const updateRule = (id: string, field: string, value: any) => {
    setRules(rules.map((rule: any) => (rule.id === id ? { ...rule, [field]: value } : rule)))
  }

  const handleGenerateTimetable = () => {
    onUpdate({ timetableRules: rules })
    // Here you would typically call the timetable generation API
    console.log("Generating timetable with rules:", rules)
    setIsGenerateDialogOpen(false)
    // Navigate to results or dashboard
  }

  const handleNext = () => {
    onUpdate({ timetableRules: rules })
    onNext()
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-balance mb-2">Timetable Constraints</h2>
        <p className="text-muted-foreground">Configure rules and constraints for timetable generation.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Scheduling Rules</CardTitle>
          <CardDescription>Configure the importance and activation of scheduling constraints</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {/* Header */}
            <div className="grid grid-cols-4 gap-4 text-sm font-medium text-muted-foreground border-b pb-2">
              <div>Rule</div>
              <div>Importance</div>
              <div>Active</div>
              <div>Actions</div>
            </div>

            {/* Rules */}
            {rules.map((rule: any) => (
              <div key={rule.id} className="grid grid-cols-4 gap-4 items-center">
                <div className="flex items-center gap-2">
                  <span className="font-medium">{rule.name}</span>
                  <Button variant="ghost" size="icon" className="h-4 w-4">
                    <HelpCircle className="h-3 w-3" />
                  </Button>
                </div>
                <div>
                  <Select value={rule.importance} onValueChange={(value) => updateRule(rule.id, "importance", value)}>
                    <SelectTrigger className="w-full">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Important">Important</SelectItem>
                      <SelectItem value="Less important">Less important</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex justify-center">
                  <Switch checked={rule.active} onCheckedChange={(checked) => updateRule(rule.id, "active", checked)} />
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="icon" className="h-6 w-6">
                    <HelpCircle className="h-3 w-3" />
                  </Button>
                  <Button variant="ghost" size="icon" className="h-6 w-6">
                    <Edit className="h-3 w-3" />
                  </Button>
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between text-sm text-muted-foreground mt-6">
            <span>1-9 din 9</span>
            <div className="flex items-center gap-2">
              <span>Items/page</span>
              <Badge variant="outline">10</Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-between">
        <Button variant="outline" onClick={() => window.history.back()}>
          Previous step
        </Button>

        <Dialog open={isGenerateDialogOpen} onOpenChange={setIsGenerateDialogOpen}>
          <DialogTrigger asChild>
            <Button size="lg" className="bg-primary">
              Generate timetable
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Generate timetable</DialogTitle>
              <DialogDescription>Before generating the timetable...</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <p className="font-medium mb-2">1. Make sure the entered data is correct.</p>
                <p className="font-medium mb-4">
                  2. Set the maximum time for generating the timetable.{" "}
                  <span className="font-bold">The recommended time is 1 minutes.</span>
                </p>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Generation time (minutes) *</label>
                <Select value={generationTime} onValueChange={setGenerationTime}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">1</SelectItem>
                    <SelectItem value="2">2</SelectItem>
                    <SelectItem value="3">3</SelectItem>
                    <SelectItem value="5">5</SelectItem>
                    <SelectItem value="10">10</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex justify-end gap-2 pt-4">
                <Button variant="outline" onClick={() => setIsGenerateDialogOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleGenerateTimetable}>Generate timetable</Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}
