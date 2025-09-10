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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"
import { CheckCircle, Clock, Zap } from "lucide-react"
import { useRouter } from "next/navigation"

interface GenerateTimetableDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function GenerateTimetableDialog({ open, onOpenChange }: GenerateTimetableDialogProps) {
  const [generationTime, setGenerationTime] = useState("1")
  const [isGenerating, setIsGenerating] = useState(false)
  const [progress, setProgress] = useState(0)
  const [isComplete, setIsComplete] = useState(false)
  const router = useRouter()

  const handleGenerate = async () => {
    setIsGenerating(true)
    setProgress(0)

    // Simulate timetable generation with progress updates
    const totalTime = Number.parseInt(generationTime) * 1000 // Convert to milliseconds
    const interval = totalTime / 100 // Update progress every 1% of total time

    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval)
          setIsGenerating(false)
          setIsComplete(true)
          return 100
        }
        return prev + 1
      })
    }, interval)
  }

  const handleViewTimetable = () => {
    router.push("/dashboard/timetables/view")
    onOpenChange(false)
    // Reset state
    setIsGenerating(false)
    setProgress(0)
    setIsComplete(false)
  }

  const handleClose = () => {
    onOpenChange(false)
    // Reset state
    setIsGenerating(false)
    setProgress(0)
    setIsComplete(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2">
            <Zap className="h-5 w-5 text-pastel-blue" />
            <span>Generate timetable</span>
          </DialogTitle>
          <DialogDescription>
            {isComplete
              ? "Timetable generation completed successfully!"
              : isGenerating
                ? "Generating your optimized timetable..."
                : "Configure generation settings and create your school timetable"}
          </DialogDescription>
        </DialogHeader>

        <div className="py-6">
          {!isGenerating && !isComplete && (
            <div className="space-y-4">
              <div className="space-y-2">
                <p className="text-sm font-medium">Before generating the timetable...</p>
                <div className="space-y-2 text-sm text-muted-foreground">
                  <p>1. Make sure the entered data is correct.</p>
                  <p>
                    2. Set the maximum time for generating the timetable.{" "}
                    <span className="font-medium text-foreground">The recommended time is 1 minute.</span>
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="generation-time">Generation time (minutes) *</Label>
                <Select value={generationTime} onValueChange={setGenerationTime}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">1 minute</SelectItem>
                    <SelectItem value="2">2 minutes</SelectItem>
                    <SelectItem value="3">3 minutes</SelectItem>
                    <SelectItem value="5">5 minutes</SelectItem>
                    <SelectItem value="10">10 minutes</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          )}

          {isGenerating && (
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <Clock className="h-4 w-4 text-pastel-blue animate-spin" />
                <span className="text-sm font-medium">Generating timetable...</span>
              </div>
              <Progress value={progress} className="w-full" />
              <p className="text-sm text-muted-foreground text-center">{progress}% complete</p>
            </div>
          )}

          {isComplete && (
            <div className="space-y-4 text-center">
              <div className="flex justify-center">
                <CheckCircle className="h-12 w-12 text-green-500" />
              </div>
              <div>
                <h3 className="font-medium text-green-700">Timetable Generated Successfully!</h3>
                <p className="text-sm text-muted-foreground">
                  Your optimized timetable has been created with all constraints applied.
                </p>
              </div>
            </div>
          )}
        </div>

        <DialogFooter>
          {!isGenerating && !isComplete && (
            <>
              <Button variant="outline" onClick={handleClose}>
                Cancel
              </Button>
              <Button onClick={handleGenerate} className="bg-pastel-blue hover:bg-pastel-blue/90">
                Generate timetable
              </Button>
            </>
          )}

          {isGenerating && (
            <Button variant="outline" onClick={handleClose}>
              Cancel Generation
            </Button>
          )}

          {isComplete && (
            <>
              <Button variant="outline" onClick={handleClose}>
                Close
              </Button>
              <Button onClick={handleViewTimetable} className="bg-pastel-green hover:bg-pastel-green/90">
                View Timetable
              </Button>
            </>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
