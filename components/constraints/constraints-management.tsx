"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Settings, Info, Edit, Zap } from "lucide-react"
import { GenerateTimetableDialog } from "./generate-timetable-dialog"

// Mock data for timetable constraints
const mockConstraints = [
  {
    id: "1",
    rule: "Commute time",
    description: "Ensure adequate time between classes in different buildings",
    importance: "Important",
    active: false,
    category: "logistics",
  },
  {
    id: "2",
    rule: "Minimize working days for teachers",
    description: "Reduce the number of days teachers need to be present",
    importance: "Less important",
    active: true,
    category: "teacher-optimization",
  },
  {
    id: "3",
    rule: "Lessons grouped by building",
    description: "Schedule lessons in the same building consecutively",
    importance: "Less important",
    active: true,
    category: "logistics",
  },
  {
    id: "4",
    rule: "Uniform distribution of lessons across days",
    description: "Spread lessons evenly throughout the week",
    importance: "Important",
    active: true,
    category: "distribution",
  },
  {
    id: "5",
    rule: "Minimize teachers gaps",
    description: "Reduce free periods between teacher's lessons",
    importance: "Less important",
    active: true,
    category: "teacher-optimization",
  },
  {
    id: "6",
    rule: "Early placement of important lessons",
    description: "Schedule high-priority subjects in morning slots",
    importance: "Important",
    active: true,
    category: "academic",
  },
  {
    id: "7",
    rule: "Consecutive identical lessons",
    description: "Allow back-to-back lessons of the same subject",
    importance: "Important",
    active: true,
    category: "academic",
  },
  {
    id: "8",
    rule: "No 3 identical lessons in the same day",
    description: "Prevent more than 2 consecutive lessons of same subject",
    importance: "Important",
    active: true,
    category: "academic",
  },
  {
    id: "9",
    rule: "At least 3 days per week for important high-frequency lessons",
    description: "Distribute important subjects across multiple days",
    importance: "Important",
    active: true,
    category: "distribution",
  },
]

export function ConstraintsManagement() {
  const [constraints, setConstraints] = useState(mockConstraints)
  const [isGenerateDialogOpen, setIsGenerateDialogOpen] = useState(false)

  const toggleConstraint = (id: string) => {
    setConstraints(
      constraints.map((constraint) =>
        constraint.id === id ? { ...constraint, active: !constraint.active } : constraint,
      ),
    )
  }

  const updateImportance = (id: string, importance: string) => {
    setConstraints(constraints.map((constraint) => (constraint.id === id ? { ...constraint, importance } : constraint)))
  }

  const getImportanceColor = (importance: string) => {
    switch (importance) {
      case "Important":
        return "bg-red-100 text-red-800 border-red-200"
      case "Less important":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "logistics":
        return "🏢"
      case "teacher-optimization":
        return "👨‍🏫"
      case "distribution":
        return "📊"
      case "academic":
        return "📚"
      default:
        return "⚙️"
    }
  }

  const stats = {
    total: constraints.length,
    active: constraints.filter((c) => c.active).length,
    important: constraints.filter((c) => c.importance === "Important").length,
    lessImportant: constraints.filter((c) => c.importance === "Less important").length,
  }

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Rules</CardTitle>
            <Settings className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-pastel-blue">{stats.total}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Rules</CardTitle>
            <Zap className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-pastel-green">{stats.active}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Important</CardTitle>
            <Info className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-500">{stats.important}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Less Important</CardTitle>
            <Info className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-500">{stats.lessImportant}</div>
          </CardContent>
        </Card>
      </div>

      {/* Actions Bar */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold">Scheduling Rules</h2>
          <p className="text-sm text-muted-foreground">Configure constraints and priorities for timetable generation</p>
        </div>
        <Button
          onClick={() => setIsGenerateDialogOpen(true)}
          className="bg-pastel-blue hover:bg-pastel-blue/90"
          size="lg"
        >
          <Zap className="mr-2 h-4 w-4" />
          Generate timetable
        </Button>
      </div>

      {/* Constraints Table */}
      <Card>
        <CardHeader>
          <CardTitle>Timetable Constraints</CardTitle>
          <CardDescription>Manage rules that govern how timetables are generated</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {constraints.map((constraint) => (
              <div
                key={constraint.id}
                className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50"
              >
                <div className="flex items-center space-x-4">
                  <div className="text-2xl">{getCategoryIcon(constraint.category)}</div>
                  <div className="flex-1">
                    <h3 className="font-medium">{constraint.rule}</h3>
                    <p className="text-sm text-muted-foreground">{constraint.description}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <Select
                    value={constraint.importance}
                    onValueChange={(value) => updateImportance(constraint.id, value)}
                  >
                    <SelectTrigger className="w-[140px]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Important">Important</SelectItem>
                      <SelectItem value="Less important">Less important</SelectItem>
                    </SelectContent>
                  </Select>
                  <Badge className={getImportanceColor(constraint.importance)}>{constraint.importance}</Badge>
                  <Switch checked={constraint.active} onCheckedChange={() => toggleConstraint(constraint.id)} />
                  <Button variant="ghost" size="sm">
                    <Info className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Edit className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Generate Timetable Dialog */}
      <GenerateTimetableDialog open={isGenerateDialogOpen} onOpenChange={setIsGenerateDialogOpen} />
    </div>
  )
}
