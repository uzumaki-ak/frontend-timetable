"use client"

import { useState } from "react"
import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"
import { ArrowLeft, ArrowRight } from "lucide-react"
import { SchoolConfigStep } from "./steps/school-config-step"
import { ClassesStep } from "./steps/classes-step"
import { DivisionsStep } from "./steps/divisions-step"
import { SubjectsStep } from "./steps/subjects-step"
import { TeachersStep } from "./steps/teachers-step"
import { LessonsStep } from "./steps/lessons-step"
import { TimetableConstraintsStep } from "./steps/timetable-constraints-step"

const steps = [
  { id: 1, name: "School config", component: SchoolConfigStep },
  { id: 2, name: "Classes", component: ClassesStep },
  { id: 3, name: "Divisions", component: DivisionsStep },
  { id: 4, name: "Subjects", component: SubjectsStep },
  { id: 5, name: "Teachers", component: TeachersStep },
  { id: 6, name: "Lessons", component: LessonsStep },
  { id: 7, name: "Timetable constraints", component: TimetableConstraintsStep },
]

export function SchoolConfigurationWizard() {
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState({})

  const progress = (currentStep / steps.length) * 100
  const CurrentStepComponent = steps.find((step) => step.id === currentStep)?.component

  const handleNext = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleStepClick = (stepId: number) => {
    setCurrentStep(stepId)
  }

  const updateFormData = (stepData: any) => {
    setFormData((prev) => ({ ...prev, ...stepData }))
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header with progress */}
      <div className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-2xl font-bold">School Configuration</h1>
            <div className="text-sm text-muted-foreground">
              Step {currentStep} of {steps.length}
            </div>
          </div>
          <Progress value={progress} className="mb-4" />

          {/* Step indicators */}
          <div className="flex items-center justify-between">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center">
                <button
                  onClick={() => handleStepClick(step.id)}
                  className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-medium transition-colors ${
                    step.id === currentStep
                      ? "bg-primary text-primary-foreground"
                      : step.id < currentStep
                        ? "bg-chart-1 text-background"
                        : "bg-muted text-muted-foreground"
                  }`}
                >
                  {step.id}
                </button>
                <span
                  className={`ml-2 text-sm font-medium ${
                    step.id === currentStep ? "text-foreground" : "text-muted-foreground"
                  }`}
                >
                  {step.name}
                </span>
                {index < steps.length - 1 && <div className="mx-4 h-px flex-1 bg-border hidden sm:block" />}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Step content */}
      <div className="container mx-auto px-4 py-8">
        {CurrentStepComponent && (
          <CurrentStepComponent
            data={formData}
            onUpdate={updateFormData}
            onNext={handleNext}
            onPrevious={handlePrevious}
          />
        )}
      </div>

      {/* Navigation */}
      <div className="fixed bottom-0 left-0 right-0 border-t border-border bg-background/95 backdrop-blur">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Button
              variant="outline"
              onClick={handlePrevious}
              disabled={currentStep === 1}
              className="flex items-center bg-transparent"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Previous step
            </Button>

            <div className="text-sm text-muted-foreground">Current step details</div>

            <Button onClick={handleNext} disabled={currentStep === steps.length} className="flex items-center">
              {currentStep === steps.length ? "Generate timetable" : "Next step"}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
