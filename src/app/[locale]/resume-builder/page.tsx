import { useTranslations } from "next-intl";
import type { Metadata } from "next";
import { ResumeFormWrapper } from "@/components/resume/resume-form-wrapper";
import { ShareButtons } from "@/components/shared/share-buttons";

export const metadata: Metadata = {
  title: "Free Resume Builder - ATS-Friendly Templates | Hindi & English",
  description: "Create professional ATS-friendly resumes with our free online resume builder. Multiple templates, Hindi & English support. No signup required. Download as PDF instantly.",
  keywords: ["resume builder", "free resume maker", "ATS friendly resume", "Hindi resume", "fresher resume", "professional resume template"],
};

export default function ResumeBuilderPage() {
  const t = useTranslations("nav");

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-8">
        <h1 className="text-3xl md:text-4xl font-bold mb-2">
          {t("resumeBuilder")}
        </h1>
        <p className="text-muted-foreground mb-4">
          Fill in your details step by step. Your resume will be ready in minutes.
        </p>
        <div className="flex justify-center">
          <ShareButtons title="Free Resume Builder" text="Build your ATS-friendly resume for free on CareerBanao!" />
        </div>
      </div>
      <ResumeFormWrapper />
    </div>
  );
}
