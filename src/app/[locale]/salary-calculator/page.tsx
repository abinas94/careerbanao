import { useTranslations } from "next-intl";
import type { Metadata } from "next";
import { SalaryCalculatorClient } from "@/components/salary/salary-calculator-client";

export const metadata: Metadata = {
  title: "Salary Calculator India - CTC to In-Hand Breakdown",
  description: "Calculate your in-hand salary from CTC. See PF, HRA, tax deductions, and net take-home pay. Free CTC to in-hand salary calculator for Indian employees.",
  keywords: ["salary calculator", "CTC to in-hand", "salary breakup", "PF calculation", "HRA calculator", "India salary structure"],
};

export default function SalaryCalculatorPage() {
  const t = useTranslations("nav");

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-8">
        <h1 className="text-3xl md:text-4xl font-bold mb-2">
          {t("salaryCalculator")}
        </h1>
        <p className="text-muted-foreground">
          CTC to in-hand salary breakdown. See PF, tax, HRA, and all deductions clearly.
        </p>
      </div>
      <div className="max-w-3xl mx-auto">
        <SalaryCalculatorClient />
      </div>
    </div>
  );
}
