"use client";

import React, { createContext, useContext, useState, useCallback } from "react";
import { ResumeData, defaultResumeData } from "./types";

export type ResumeStep = 0 | 1 | 2 | 3 | 4;

interface ResumeContextType {
  data: ResumeData;
  currentStep: ResumeStep;
  isCompleted: boolean;
  setCurrentStep: (step: ResumeStep) => void;
  updatePersonalInfo: (info: ResumeData["personalInfo"]) => void;
  updateEducation: (education: ResumeData["education"]) => void;
  updateExperience: (experience: ResumeData["experience"]) => void;
  updateSkills: (skills: ResumeData["skills"]) => void;
  updateSummary: (summary: ResumeData["summary"]) => void;
  goNext: () => void;
  goBack: () => void;
  completeForm: () => void;
  resetForm: () => void;
}

const ResumeContext = createContext<ResumeContextType | null>(null);

export function ResumeProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<ResumeData>(defaultResumeData);
  const [currentStep, setCurrentStep] = useState<ResumeStep>(0);
  const [isCompleted, setIsCompleted] = useState(false);

  const updatePersonalInfo = useCallback((info: ResumeData["personalInfo"]) => {
    setData((prev) => ({ ...prev, personalInfo: info }));
  }, []);

  const updateEducation = useCallback((education: ResumeData["education"]) => {
    setData((prev) => ({ ...prev, education }));
  }, []);

  const updateExperience = useCallback((experience: ResumeData["experience"]) => {
    setData((prev) => ({ ...prev, experience }));
  }, []);

  const updateSkills = useCallback((skills: ResumeData["skills"]) => {
    setData((prev) => ({ ...prev, skills }));
  }, []);

  const updateSummary = useCallback((summary: ResumeData["summary"]) => {
    setData((prev) => ({ ...prev, summary }));
  }, []);

  const goNext = useCallback(() => {
    setCurrentStep((prev) => Math.min(prev + 1, 4) as ResumeStep);
  }, []);

  const goBack = useCallback(() => {
    setCurrentStep((prev) => Math.max(prev - 1, 0) as ResumeStep);
  }, []);

  const completeForm = useCallback(() => {
    setIsCompleted(true);
  }, []);

  const resetForm = useCallback(() => {
    setData(defaultResumeData);
    setCurrentStep(0);
    setIsCompleted(false);
  }, []);

  return (
    <ResumeContext.Provider
      value={{
        data,
        currentStep,
        isCompleted,
        setCurrentStep,
        updatePersonalInfo,
        updateEducation,
        updateExperience,
        updateSkills,
        updateSummary,
        goNext,
        goBack,
        completeForm,
        resetForm,
      }}
    >
      {children}
    </ResumeContext.Provider>
  );
}

export function useResume() {
  const context = useContext(ResumeContext);
  if (!context) {
    throw new Error("useResume must be used within a ResumeProvider");
  }
  return context;
}
