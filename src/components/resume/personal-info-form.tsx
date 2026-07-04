"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useTranslations } from "next-intl";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { useResume } from "@/lib/resume/context";
import { personalInfoSchema, type PersonalInfo } from "@/lib/resume/types";

export function PersonalInfoForm() {
  const t = useTranslations("common");
  const { data, updatePersonalInfo, goNext } = useResume();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<PersonalInfo>({
    resolver: zodResolver(personalInfoSchema),
    defaultValues: data.personalInfo,
  });

  const onSubmit = (values: PersonalInfo) => {
    updatePersonalInfo(values);
    goNext();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div className="space-y-2">
        <Label htmlFor="fullName">Full Name / पूरा नाम *</Label>
        <Input
          id="fullName"
          placeholder="e.g. Rahul Sharma"
          {...register("fullName")}
        />
        {errors.fullName && (
          <p className="text-sm text-destructive">{errors.fullName.message}</p>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="email">Email *</Label>
          <Input
            id="email"
            type="email"
            placeholder="rahul@example.com"
            {...register("email")}
          />
          {errors.email && (
            <p className="text-sm text-destructive">{errors.email.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="phone">Phone / फोन नंबर *</Label>
          <Input
            id="phone"
            type="tel"
            placeholder="+91 98765 43210"
            {...register("phone")}
          />
          {errors.phone && (
            <p className="text-sm text-destructive">{errors.phone.message}</p>
          )}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="location">City / Location / शहर *</Label>
        <Input
          id="location"
          placeholder="e.g. Mumbai, Maharashtra"
          {...register("location")}
        />
        {errors.location && (
          <p className="text-sm text-destructive">{errors.location.message}</p>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="linkedin">LinkedIn URL (optional)</Label>
          <Input
            id="linkedin"
            type="url"
            placeholder="https://linkedin.com/in/yourprofile"
            {...register("linkedin")}
          />
          {errors.linkedin && (
            <p className="text-sm text-destructive">{errors.linkedin.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="portfolio">Portfolio / Website (optional)</Label>
          <Input
            id="portfolio"
            type="url"
            placeholder="https://yoursite.com"
            {...register("portfolio")}
          />
          {errors.portfolio && (
            <p className="text-sm text-destructive">{errors.portfolio.message}</p>
          )}
        </div>
      </div>

      <div className="flex justify-end pt-4">
        <Button type="submit">{t("next")} →</Button>
      </div>
    </form>
  );
}
