"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Plus, X, Search } from "lucide-react"

interface DivisionsStepProps {
  data: any
  onUpdate: (data: any) => void
  onNext: () => void
  onPrevious: () => void
}

export function DivisionsStep({ data, onUpdate, onNext }: DivisionsStepProps) {
  const [divisions, setDivisions] = useState(data.divisions || [{ id: "1", name: "Whole class", abbreviation: "" }])
  const [searchTerm, setSearchTerm] = useState("")

  const addDivision = () => {
    const newDivision = {
      id: Date.now().toString(),
      name: "",
      abbreviation: "",
    }
    setDivisions([...divisions, newDivision])
  }

  const removeDivision = (id: string) => {
    // Don't allow removing if it's the only division
    if (divisions.length > 1) {
      setDivisions(divisions.filter((div: any) => div.id !== id))
    }
  }

  const updateDivision = (id: string, field: string, value: string) => {
    setDivisions(divisions.map((div: any) => (div.id === id ? { ...div, [field]: value } : div)))
  }

  const filteredDivisions = divisions.filter((div: any) => div.name.toLowerCase().includes(searchTerm.toLowerCase()))

  const handleNext = () => {
    onUpdate({ divisions })
    onNext()
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-balance mb-2">Divisions</h2>
        <p className="text-muted-foreground">Configure class divisions or groups for your school.</p>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Division Management</CardTitle>
              <CardDescription>Add and manage class divisions</CardDescription>
            </div>
            <Button onClick={addDivision}>
              <Plus className="mr-2 h-4 w-4" />
              New Division
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Division name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>

          {/* Divisions Table */}
          <div className="space-y-4">
            <div className="grid grid-cols-3 gap-4 text-sm font-medium text-muted-foreground border-b pb-2">
              <div>Abbreviation</div>
              <div>Name</div>
              <div>Actions</div>
            </div>

            {filteredDivisions.map((division: any, index: number) => (
              <div key={division.id} className="grid grid-cols-3 gap-4 items-center">
                <Input
                  placeholder="e.g., WC"
                  value={division.abbreviation}
                  onChange={(e) => updateDivision(division.id, "abbreviation", e.target.value)}
                />
                <Input
                  placeholder="e.g., Whole class"
                  value={division.name}
                  onChange={(e) => updateDivision(division.id, "name", e.target.value)}
                />
                <div className="flex items-center gap-2">
                  {divisions.length > 1 && (
                    <Button variant="ghost" size="icon" onClick={() => removeDivision(division.id)}>
                      <X className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span>
              1-{filteredDivisions.length} din {divisions.length}
            </span>
            <div className="flex items-center gap-2">
              <span>Items/page</span>
              <Badge variant="outline">10</Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-end">
        <Button onClick={handleNext} size="lg">
          Continue to Subjects
        </Button>
      </div>
    </div>
  )
}
