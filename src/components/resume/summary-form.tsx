"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useResume } from "@/lib/resume/context";
import { summarySchema, type Summary } from "@/lib/resume/types";

export function SummaryForm() {
  const t = useTranslations("common");
  const { data, updateSummary, goBack, completeForm } = useResume();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<Summary>({
    resolver: zodResolver(summarySchema),
    defaultValues: data.summary,
  });

  const summaryValue = watch("summary");
  const charCount = summaryValue?.length || 0;

  const onSubmit = (values: Summary) => {
    updateSummary(values);
    completeForm();
  };

  const examples = [
    "Motivated B.Tech graduate with strong skills in React and Node.js. Seeking a software development role where I can apply my full-stack knowledge to build scalable applications.",
    "Experienced freelance graphic designer with 3+ years of experience working with startups and SMEs. Proficient in Figma, Photoshop, and brand identity design.",
    "Detail-oriented commerce graduate with expertise in GST compliance and Tally ERP. Looking for an accountant role in a growing organization.",
  ];

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="summary">
          Professional Summary / प्रोफेशनल सारांश *
        </Label>
        <p className="text-xs text-muted-foreground">
          Write 2-3 sentences about who you are, your key skills, and what you are looking for.
          This appears at the top of your resume.
        </p>
        <Textarea
          id="summary"
          rows={5}
          placeholder="e.g. Motivated B.Tech graduate with strong skills in React and Node.js..."
          {...register("summary")}
        />
        <div className="flex justify-between">
          {errors.summary ? (
            <p className="text-sm text-destructive">{errors.summary.message}</p>
          ) : (
            <span />
          )}
          <span
            className={`text-xs ${
              charCount > 500
                ? "text-destructive"
                : charCount >= 30
                ? "text-muted-foreground"
                : "text-muted-foreground"
            }`}
          >
            {charCount}/500
          </span>
        </div>
      </div>

      {/* Example summaries */}
      <div className="space-y-3">
        <p className="text-sm font-medium text-muted-foreground">
          Examples / उदाहरण (click to use):
        </p>
        <div className="space-y-2">
          {examples.map((example, i) => (
            <button
              key={i}
              type="button"
              onClick={() => {
                const textarea = document.getElementById("summary") as HTMLTextAreaElement;
                if (textarea) {
                  // Trigger React Hook Form update via native input event
                  const nativeInputValueSetter = Object.getOwnPropertyDescriptor(
                    window.HTMLTextAreaElement.prototype,
                    "value"
                  )?.set;
                  nativeInputValueSetter?.call(textarea, example);
                  textarea.dispatchEvent(new Event("input", { bubbles: true }));
                }
              }}
              className="block w-full text-left p-3 text-xs text-muted-foreground border border-border rounded-md hover:border-primary/50 hover:bg-accent transition-colors"
            >
              {example}
            </button>
          ))}
        </div>
      </div>

      <div className="flex justify-between pt-4">
        <Button type="button" variant="ghost" onClick={goBack}>
          ← {t("back")}
        </Button>
        <Button type="submit">
          {t("preview")} Resume →
        </Button>
      </div>
    </form>
  );
}
