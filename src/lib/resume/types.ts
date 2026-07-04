import { z } from "zod";

// --- Zod Schemas ---

export const personalInfoSchema = z.object({
  fullName: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email"),
  phone: z.string().min(10, "Phone number must be at least 10 digits"),
  location: z.string().min(2, "Please enter your city/location"),
  linkedin: z.string().url("Please enter a valid URL").optional().or(z.literal("")),
  portfolio: z.string().url("Please enter a valid URL").optional().or(z.literal("")),
});

export const educationEntrySchema = z.object({
  id: z.string(),
  institution: z.string().min(2, "Institution name is required"),
  degree: z.string().min(2, "Degree is required"),
  field: z.string().min(2, "Field of study is required"),
  startDate: z.string().min(1, "Start date is required"),
  endDate: z.string().optional().or(z.literal("")),
  current: z.boolean(),
  grade: z.string().optional().or(z.literal("")),
});

export const educationSchema = z.object({
  entries: z.array(educationEntrySchema).min(1, "Add at least one education entry"),
});

export const experienceEntrySchema = z.object({
  id: z.string(),
  company: z.string().min(2, "Company name is required"),
  position: z.string().min(2, "Position/role is required"),
  startDate: z.string().min(1, "Start date is required"),
  endDate: z.string().optional().or(z.literal("")),
  current: z.boolean(),
  description: z.string().min(10, "Add a brief description of your role"),
});

export const experienceSchema = z.object({
  entries: z.array(experienceEntrySchema),
});

export const skillsSchema = z.object({
  skills: z.array(z.string().min(1)).min(1, "Add at least one skill"),
  languages: z.array(z.string()).optional(),
});

export const summarySchema = z.object({
  summary: z.string().min(30, "Summary should be at least 30 characters").max(500, "Summary should be under 500 characters"),
});

// --- Combined Resume Schema ---

export const resumeSchema = z.object({
  personalInfo: personalInfoSchema,
  education: educationSchema,
  experience: experienceSchema,
  skills: skillsSchema,
  summary: summarySchema,
});

// --- TypeScript Types (inferred from schemas) ---

export type PersonalInfo = z.infer<typeof personalInfoSchema>;
export type EducationEntry = z.infer<typeof educationEntrySchema>;
export type Education = z.infer<typeof educationSchema>;
export type ExperienceEntry = z.infer<typeof experienceEntrySchema>;
export type Experience = z.infer<typeof experienceSchema>;
export type Skills = z.infer<typeof skillsSchema>;
export type Summary = z.infer<typeof summarySchema>;
export type ResumeData = z.infer<typeof resumeSchema>;

// --- Default Values ---

export const defaultResumeData: ResumeData = {
  personalInfo: {
    fullName: "",
    email: "",
    phone: "",
    location: "",
    linkedin: "",
    portfolio: "",
  },
  education: {
    entries: [
      {
        id: crypto.randomUUID ? crypto.randomUUID() : "edu-1",
        institution: "",
        degree: "",
        field: "",
        startDate: "",
        endDate: "",
        current: false,
        grade: "",
      },
    ],
  },
  experience: {
    entries: [],
  },
  skills: {
    skills: [],
    languages: [],
  },
  summary: {
    summary: "",
  },
};
