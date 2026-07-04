"use client";

import { User, GraduationCap, Briefcase, Lightbulb, FileText } from "lucide-react";
import { useResume, ResumeProvider } from "@/lib/resume/context";
import { PersonalInfoForm } from "./personal-info-form";
import { EducationForm } from "./education-form";
import { ExperienceForm } from "./experience-form";
import { SkillsForm } from "./skills-form";
import { SummaryForm } from "./summary-form";
import { ResumePreview } from "./resume-preview";
import { cn } from "@/lib/utils";

const steps = [
  { key: "personal", icon: User, label: "Personal Info" },
  { key: "education", icon: GraduationCap, label: "Education" },
  { key: "experience", icon: Briefcase, label: "Experience" },
  { key: "skills", icon: Lightbulb, label: "Skills" },
  { key: "summary", icon: FileText, label: "Summary" },
] as const;

function StepContent() {
  const { currentStep } = useResume();

  switch (currentStep) {
    case 0:
      return <PersonalInfoForm />;
    case 1:
      return <EducationForm />;
    case 2:
      return <ExperienceForm />;
    case 3:
      return <SkillsForm />;
    case 4:
      return <SummaryForm />;
    default:
      return null;
  }
}

function ProgressIndicator() {
  const { currentStep, setCurrentStep } = useResume();

  return (
    <div className="w-full">
      {/* Desktop progress */}
      <div className="hidden sm:flex items-center justify-between mb-8">
        {steps.map((step, index) => {
          const Icon = step.icon;
          const isActive = index === currentStep;
          const isCompleted = index < currentStep;

          return (
            <div key={step.key} className="flex flex-col items-center flex-1">
              <div className="flex items-center w-full">
                {index > 0 && (
                  <div
                    className={cn(
                      "flex-1 h-0.5",
                      isCompleted ? "bg-primary" : "bg-border"
                    )}
                  />
                )}
                <button
                  type="button"
                  onClick={() => {
                    if (isCompleted) setCurrentStep(index as 0 | 1 | 2 | 3 | 4);
                  }}
                  disabled={!isCompleted && !isActive}
                  className={cn(
                    "w-10 h-10 rounded-full flex items-center justify-center transition-all",
                    isActive && "bg-primary text-primary-foreground ring-4 ring-primary/20",
                    isCompleted && "bg-primary text-primary-foreground cursor-pointer",
                    !isActive && !isCompleted && "bg-muted text-muted-foreground"
                  )}
                  aria-label={step.label}
                  aria-current={isActive ? "step" : undefined}
                >
                  <Icon className="h-4 w-4" />
                </button>
                {index < steps.length - 1 && (
                  <div
                    className={cn(
                      "flex-1 h-0.5",
                      index < currentStep ? "bg-primary" : "bg-border"
                    )}
                  />
                )}
              </div>
              <span
                className={cn(
                  "text-xs mt-2 text-center",
                  isActive ? "text-primary font-medium" : "text-muted-foreground"
                )}
              >
                {step.label}
              </span>
            </div>
          );
        })}
      </div>

      {/* Mobile progress */}
      <div className="sm:hidden mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium">
            Step {currentStep + 1} of {steps.length}
          </span>
          <span className="text-sm text-muted-foreground">
            {steps[currentStep].label}
          </span>
        </div>
        <div className="w-full bg-muted rounded-full h-2">
          <div
            className="bg-primary h-2 rounded-full transition-all duration-300"
            style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
          />
        </div>
      </div>
    </div>
  );
}

function ResumeFormContent() {
  const { isCompleted } = useResume();

  if (isCompleted) {
    return (
      <div className="max-w-3xl mx-auto">
        <div className="border border-border rounded-lg p-6 sm:p-8 bg-card">
          <ResumePreview />
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <ProgressIndicator />
      <div className="border border-border rounded-lg p-6 sm:p-8 bg-card">
        <StepContent />
      </div>
    </div>
  );
}

export function ResumeFormWrapper() {
  return (
    <ResumeProvider>
      <ResumeFormContent />
    </ResumeProvider>
  );
}
