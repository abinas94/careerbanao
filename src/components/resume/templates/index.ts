import { ClassicTemplate } from "./classic";
import { ModernTemplate } from "./modern";
import { MinimalTemplate } from "./minimal";
import type { ResumeData } from "@/lib/resume/types";

export type TemplateId = "classic" | "modern" | "minimal";

export interface TemplateConfig {
  id: TemplateId;
  name: string;
  description: string;
  component: React.ComponentType<{ data: ResumeData }>;
  preview: {
    bgColor: string;
    accentColor: string;
    layout: "single" | "two-column" | "centered";
  };
}

export const templates: TemplateConfig[] = [
  {
    id: "classic",
    name: "Classic",
    description: "Clean single-column layout. Traditional and ATS-friendly.",
    component: ClassicTemplate,
    preview: {
      bgColor: "bg-white",
      accentColor: "border-blue-500",
      layout: "single",
    },
  },
  {
    id: "modern",
    name: "Modern",
    description: "Two-column with dark sidebar. Stands out visually.",
    component: ModernTemplate,
    preview: {
      bgColor: "bg-indigo-950",
      accentColor: "border-violet-500",
      layout: "two-column",
    },
  },
  {
    id: "minimal",
    name: "Minimal",
    description: "Elegant with generous whitespace. Centered header.",
    component: MinimalTemplate,
    preview: {
      bgColor: "bg-white",
      accentColor: "border-gray-400",
      layout: "centered",
    },
  },
];

export { ClassicTemplate, ModernTemplate, MinimalTemplate };
