import { useTranslations } from "next-intl";
import type { Metadata } from "next";
import { CoverLetterClient } from "@/components/cover-letter/cover-letter-client";

export const metadata: Metadata = {
  title: "Free Cover Letter Generator - Professional Templates",
  description: "Generate compelling cover letters in seconds. Choose professional, enthusiastic, or concise tone. Free, no signup. Perfect for job applications in India.",
  keywords: ["cover letter generator", "free cover letter", "job application letter", "professional cover letter", "India"],
};

export default function CoverLetterPage() {
  const t = useTranslations("nav");

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-8">
        <h1 className="text-3xl md:text-4xl font-bold mb-2">
          {t("coverLetter")} Generator
        </h1>
        <p className="text-muted-foreground">
          Write a compelling cover letter in seconds. Choose your tone, fill in details, done.
        </p>
      </div>
      <div className="max-w-3xl mx-auto">
        <CoverLetterClient />
      </div>
    </div>
  );
}
