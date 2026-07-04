import { useTranslations } from "next-intl";
import type { Metadata } from "next";
import { RentAgreementClient } from "@/components/rent-agreement/rent-agreement-client";

export const metadata: Metadata = {
  title: "Free Rent Agreement Generator - Legal PDF Download",
  description: "Generate a legal rent agreement PDF in minutes. Fill the form with landlord, tenant, and property details. Standard 11-month format. Free download, print, and sign.",
  keywords: ["rent agreement", "rental agreement PDF", "free rent agreement", "11 month rent agreement", "lease agreement India", "rent agreement format"],
};

export default function RentAgreementPage() {
  const t = useTranslations("nav");

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-8">
        <h1 className="text-3xl md:text-4xl font-bold mb-2">
          {t("rentAgreement")} Generator
        </h1>
        <p className="text-muted-foreground">
          Generate a legal rent agreement PDF. Fill the form, download, print, and sign.
        </p>
      </div>
      <div className="max-w-3xl mx-auto">
        <RentAgreementClient />
      </div>
    </div>
  );
}
