"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { Plus, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { useResume } from "@/lib/resume/context";
import { skillsSchema, type Skills } from "@/lib/resume/types";

export function SkillsForm() {
  const t = useTranslations("common");
  const { data, updateSkills, goNext, goBack } = useResume();

  const {
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<Skills>({
    resolver: zodResolver(skillsSchema),
    defaultValues: data.skills,
  });

  const [skills, setSkills] = useState<string[]>(data.skills.skills);
  const [languages, setLanguages] = useState<string[]>(data.skills.languages || []);
  const [skillInput, setSkillInput] = useState("");
  const [languageInput, setLanguageInput] = useState("");

  const addSkill = () => {
    const trimmed = skillInput.trim();
    if (trimmed && !skills.includes(trimmed)) {
      const updated = [...skills, trimmed];
      setSkills(updated);
      setValue("skills", updated);
      setSkillInput("");
    }
  };

  const removeSkill = (skill: string) => {
    const updated = skills.filter((s) => s !== skill);
    setSkills(updated);
    setValue("skills", updated);
  };

  const addLanguage = () => {
    const trimmed = languageInput.trim();
    if (trimmed && !languages.includes(trimmed)) {
      const updated = [...languages, trimmed];
      setLanguages(updated);
      setValue("languages", updated);
      setLanguageInput("");
    }
  };

  const removeLanguage = (lang: string) => {
    const updated = languages.filter((l) => l !== lang);
    setLanguages(updated);
    setValue("languages", updated);
  };

  const handleKeyDown = (
    e: React.KeyboardEvent,
    action: () => void
  ) => {
    if (e.key === "Enter") {
      e.preventDefault();
      action();
    }
  };

  const onSubmit = () => {
    // Use local state as source of truth
    updateSkills({ skills, languages });
    goNext();
  };

  const suggestedSkills = [
    "JavaScript",
    "Python",
    "React",
    "Node.js",
    "Java",
    "SQL",
    "Excel",
    "Communication",
    "Leadership",
    "Problem Solving",
    "Git",
    "HTML/CSS",
    "TypeScript",
    "Data Analysis",
    "Marketing",
    "Sales",
  ];

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* Skills */}
      <div className="space-y-3">
        <Label>Skills / कौशल *</Label>
        <div className="flex gap-2">
          <Input
            value={skillInput}
            onChange={(e) => setSkillInput(e.target.value)}
            onKeyDown={(e) => handleKeyDown(e, addSkill)}
            placeholder="Type a skill and press Enter"
            className="flex-1"
          />
          <Button type="button" variant="outline" onClick={addSkill}>
            <Plus className="h-4 w-4" />
          </Button>
        </div>

        {errors.skills && (
          <p className="text-sm text-destructive">{errors.skills.message}</p>
        )}

        {/* Skill tags */}
        {skills.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {skills.map((skill) => (
              <span
                key={skill}
                className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm"
              >
                {skill}
                <button
                  type="button"
                  onClick={() => removeSkill(skill)}
                  className="hover:text-destructive"
                  aria-label={`Remove ${skill}`}
                >
                  <X className="h-3 w-3" />
                </button>
              </span>
            ))}
          </div>
        )}

        {/* Suggestions */}
        <div className="space-y-2">
          <p className="text-xs text-muted-foreground">Quick add / जल्दी जोड़ें:</p>
          <div className="flex flex-wrap gap-1.5">
            {suggestedSkills
              .filter((s) => !skills.includes(s))
              .slice(0, 8)
              .map((skill) => (
                <button
                  key={skill}
                  type="button"
                  onClick={() => {
                    const updated = [...skills, skill];
                    setSkills(updated);
                    setValue("skills", updated);
                  }}
                  className="px-2.5 py-1 text-xs rounded-full border border-border text-muted-foreground hover:border-primary hover:text-primary transition-colors"
                >
                  + {skill}
                </button>
              ))}
          </div>
        </div>
      </div>

      {/* Languages */}
      <div className="space-y-3">
        <Label>Languages / भाषाएं (optional)</Label>
        <div className="flex gap-2">
          <Input
            value={languageInput}
            onChange={(e) => setLanguageInput(e.target.value)}
            onKeyDown={(e) => handleKeyDown(e, addLanguage)}
            placeholder="e.g. Hindi, English, Tamil"
            className="flex-1"
          />
          <Button type="button" variant="outline" onClick={addLanguage}>
            <Plus className="h-4 w-4" />
          </Button>
        </div>

        {languages.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {languages.map((lang) => (
              <span
                key={lang}
                className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-secondary text-secondary-foreground text-sm"
              >
                {lang}
                <button
                  type="button"
                  onClick={() => removeLanguage(lang)}
                  className="hover:text-destructive"
                  aria-label={`Remove ${lang}`}
                >
                  <X className="h-3 w-3" />
                </button>
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="flex justify-between pt-4">
        <Button type="button" variant="ghost" onClick={goBack}>
          ← {t("back")}
        </Button>
        <Button type="submit">{t("next")} →</Button>
      </div>
    </form>
  );
}
