"use client";

import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { Plus, Trash2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useResume } from "@/lib/resume/context";
import { experienceSchema, type Experience } from "@/lib/resume/types";

export function ExperienceForm() {
  const t = useTranslations("common");
  const { data, updateExperience, goNext, goBack } = useResume();

  const {
    register,
    handleSubmit,
    control,
    watch,
    formState: { errors },
  } = useForm<Experience>({
    resolver: zodResolver(experienceSchema),
    defaultValues: data.experience,
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "entries",
  });

  const onSubmit = (values: Experience) => {
    updateExperience(values);
    goNext();
  };

  const addEntry = () => {
    append({
      id: Date.now().toString(),
      company: "",
      position: "",
      startDate: "",
      endDate: "",
      current: false,
      description: "",
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {fields.length === 0 && (
        <div className="text-center py-8 border border-dashed border-border rounded-lg">
          <p className="text-muted-foreground mb-4">
            No experience added yet. Freshers can skip this step or add internships.
          </p>
          <p className="text-sm text-muted-foreground">
            फ्रेशर्स इस स्टेप को स्किप कर सकते हैं या इंटर्नशिप जोड़ सकते हैं।
          </p>
        </div>
      )}

      {fields.map((field, index) => {
        const isCurrent = watch(`entries.${index}.current`);

        return (
          <div
            key={field.id}
            className="p-4 border border-border rounded-lg space-y-4 relative"
          >
            <button
              type="button"
              onClick={() => remove(index)}
              className="absolute top-3 right-3 text-muted-foreground hover:text-destructive transition-colors"
              aria-label="Remove entry"
            >
              <Trash2 className="h-4 w-4" />
            </button>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Company / कंपनी *</Label>
                <Input
                  placeholder="e.g. TCS, Infosys, Startup name"
                  {...register(`entries.${index}.company`)}
                />
                {errors.entries?.[index]?.company && (
                  <p className="text-sm text-destructive">
                    {errors.entries[index]?.company?.message}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label>Position / पद *</Label>
                <Input
                  placeholder="e.g. Software Developer, Intern"
                  {...register(`entries.${index}.position`)}
                />
                {errors.entries?.[index]?.position && (
                  <p className="text-sm text-destructive">
                    {errors.entries[index]?.position?.message}
                  </p>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label>Start Date *</Label>
                <Input
                  type="month"
                  {...register(`entries.${index}.startDate`)}
                />
                {errors.entries?.[index]?.startDate && (
                  <p className="text-sm text-destructive">
                    {errors.entries[index]?.startDate?.message}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label>End Date</Label>
                <Input
                  type="month"
                  disabled={isCurrent}
                  {...register(`entries.${index}.endDate`)}
                />
              </div>

              <div className="flex items-end pb-2">
                <label className="flex items-center gap-2 text-sm cursor-pointer">
                  <input
                    type="checkbox"
                    className="rounded border-input"
                    {...register(`entries.${index}.current`)}
                  />
                  Currently working
                </label>
              </div>
            </div>

            <div className="space-y-2">
              <Label>Description / विवरण *</Label>
              <Textarea
                placeholder="Describe your key responsibilities and achievements. Use bullet points for clarity.&#10;&#10;e.g.&#10;• Developed REST APIs serving 10K+ users&#10;• Reduced page load time by 40%"
                rows={4}
                {...register(`entries.${index}.description`)}
              />
              {errors.entries?.[index]?.description && (
                <p className="text-sm text-destructive">
                  {errors.entries[index]?.description?.message}
                </p>
              )}
            </div>
          </div>
        );
      })}

      <Button type="button" variant="outline" onClick={addEntry} className="w-full">
        <Plus className="h-4 w-4 mr-2" />
        Add Experience / Internship
      </Button>

      <div className="flex justify-between pt-4">
        <Button type="button" variant="ghost" onClick={goBack}>
          ← {t("back")}
        </Button>
        <Button type="submit">{t("next")} →</Button>
      </div>
    </form>
  );
}
