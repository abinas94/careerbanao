"use client";

import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { Plus, Trash2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { useResume } from "@/lib/resume/context";
import { educationSchema, type Education } from "@/lib/resume/types";

export function EducationForm() {
  const t = useTranslations("common");
  const { data, updateEducation, goNext, goBack } = useResume();

  const {
    register,
    handleSubmit,
    control,
    watch,
    formState: { errors },
  } = useForm<Education>({
    resolver: zodResolver(educationSchema),
    defaultValues: data.education,
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "entries",
  });

  const onSubmit = (values: Education) => {
    updateEducation(values);
    goNext();
  };

  const addEntry = () => {
    append({
      id: Date.now().toString(),
      institution: "",
      degree: "",
      field: "",
      startDate: "",
      endDate: "",
      current: false,
      grade: "",
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {fields.map((field, index) => {
        const isCurrent = watch(`entries.${index}.current`);

        return (
          <div
            key={field.id}
            className="p-4 border border-border rounded-lg space-y-4 relative"
          >
            {fields.length > 1 && (
              <button
                type="button"
                onClick={() => remove(index)}
                className="absolute top-3 right-3 text-muted-foreground hover:text-destructive transition-colors"
                aria-label="Remove entry"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            )}

            <div className="space-y-2">
              <Label>Institution / संस्थान *</Label>
              <Input
                placeholder="e.g. IIT Delhi, Delhi University"
                {...register(`entries.${index}.institution`)}
              />
              {errors.entries?.[index]?.institution && (
                <p className="text-sm text-destructive">
                  {errors.entries[index]?.institution?.message}
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Degree / डिग्री *</Label>
                <Input
                  placeholder="e.g. B.Tech, MBA, BCA"
                  {...register(`entries.${index}.degree`)}
                />
                {errors.entries?.[index]?.degree && (
                  <p className="text-sm text-destructive">
                    {errors.entries[index]?.degree?.message}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label>Field of Study / विषय *</Label>
                <Input
                  placeholder="e.g. Computer Science"
                  {...register(`entries.${index}.field`)}
                />
                {errors.entries?.[index]?.field && (
                  <p className="text-sm text-destructive">
                    {errors.entries[index]?.field?.message}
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
                  Currently studying
                </label>
              </div>
            </div>

            <div className="space-y-2">
              <Label>Grade / CGPA (optional)</Label>
              <Input
                placeholder="e.g. 8.5 CGPA, 85%"
                {...register(`entries.${index}.grade`)}
              />
            </div>
          </div>
        );
      })}

      {errors.entries?.root && (
        <p className="text-sm text-destructive">{errors.entries.root.message}</p>
      )}

      <Button type="button" variant="outline" onClick={addEntry} className="w-full">
        <Plus className="h-4 w-4 mr-2" />
        Add Education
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
