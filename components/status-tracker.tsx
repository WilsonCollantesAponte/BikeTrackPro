"use client"

import { statusConfig } from "@/lib/mock-data"
import { CheckCircleIcon, ClockIcon } from "./icons"

interface StatusTrackerProps {
  currentStatus: keyof typeof statusConfig
  compact?: boolean
}

const steps = [
  { key: "received", label: "Recibido" },
  { key: "diagnosis", label: "Diagnóstico" },
  { key: "waiting_approval", label: "Aprobación" },
  { key: "in_progress", label: "En Reparación" },
  { key: "quality_check", label: "Control" },
  { key: "ready", label: "Lista" },
] as const

export function StatusTracker({ currentStatus, compact = false }: StatusTrackerProps) {
  const currentStep = statusConfig[currentStatus].step

  if (compact) {
    return (
      <div className="flex items-center gap-1">
        {steps.map((step, index) => {
          const stepNumber = index + 1
          const isCompleted = currentStep > stepNumber
          const isCurrent = currentStep === stepNumber

          return (
            <div key={step.key} className="flex items-center">
              <div
                className={`w-2 h-2 rounded-full transition-all ${
                  isCompleted ? "bg-primary" : isCurrent ? "bg-primary animate-pulse" : "bg-border"
                }`}
              />
              {index < steps.length - 1 && <div className={`w-4 h-0.5 ${isCompleted ? "bg-primary" : "bg-border"}`} />}
            </div>
          )
        })}
      </div>
    )
  }

  return (
    <div className="relative">
      <div className="flex justify-between">
        {steps.map((step, index) => {
          const stepNumber = index + 1
          const isCompleted = currentStep > stepNumber
          const isCurrent = currentStep === stepNumber

          return (
            <div key={step.key} className="flex flex-col items-center relative z-10">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                  isCompleted
                    ? "bg-primary text-primary-foreground"
                    : isCurrent
                      ? "bg-primary text-primary-foreground ring-4 ring-primary/30 animate-pulse"
                      : "bg-muted text-muted-foreground"
                }`}
              >
                {isCompleted ? (
                  <CheckCircleIcon className="w-5 h-5" />
                ) : isCurrent ? (
                  <ClockIcon className="w-5 h-5" />
                ) : (
                  <span className="text-sm font-medium">{stepNumber}</span>
                )}
              </div>
              <span
                className={`mt-2 text-xs font-medium text-center max-w-16 ${
                  isCompleted || isCurrent ? "text-foreground" : "text-muted-foreground"
                }`}
              >
                {step.label}
              </span>
            </div>
          )
        })}
      </div>

      {/* Progress line */}
      <div className="absolute top-5 left-0 right-0 h-0.5 bg-border -z-0">
        <div
          className="h-full bg-primary transition-all duration-500"
          style={{ width: `${((currentStep - 1) / (steps.length - 1)) * 100}%` }}
        />
      </div>
    </div>
  )
}
