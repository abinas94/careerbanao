import { useTranslations } from "next-intl";
import type { Metadata } from "next";
import { IncomeTaxClient } from "@/components/tax/income-tax-client";

export const metadata: Metadata = {
  title: "Income Tax Calculator 2025 - Old vs New Regime Comparison",
  description: "Compare Old vs New tax regime for FY 2024-25. Calculate income tax with 80C, 80D, HRA deductions. Know which regime saves you more. Free and instant.",
  keywords: ["income tax calculator", "old vs new regime", "tax calculator 2025", "80C deduction", "income tax India", "tax slab 2024-25"],
};

export default function IncomeTaxCalculatorPage() {
  const t = useTranslations("nav");

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-8">
        <h1 className="text-3xl md:text-4xl font-bold mb-2">
          {t("incomeTax")}
        </h1>
        <p className="text-muted-foreground">
          Compare Old vs New tax regime. Know your exact tax liability in seconds.
        </p>
      </div>
      <div className="max-w-3xl mx-auto">
        <IncomeTaxClient />
      </div>
    </div>
  );
}
