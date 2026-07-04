import { useTranslations } from "next-intl";
import type { Metadata } from "next";
import { InvoiceGeneratorClient } from "@/components/invoice/invoice-generator-client";

export const metadata: Metadata = {
  title: "Free Invoice Generator - GST & Non-GST Invoices PDF",
  description: "Generate professional GST and non-GST invoices instantly. CGST, SGST, IGST auto-calculation. Download as PDF. Free for freelancers and small businesses in India.",
  keywords: ["invoice generator", "GST invoice", "free invoice maker", "GST bill generator", "tax invoice PDF", "India invoice"],
};

export default function InvoiceGeneratorPage() {
  const t = useTranslations("nav");

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-8">
        <h1 className="text-3xl md:text-4xl font-bold mb-2">
          {t("invoiceGenerator")}
        </h1>
        <p className="text-muted-foreground">
          Generate professional GST & non-GST invoices. Download as PDF instantly.
        </p>
      </div>
      <div className="max-w-4xl mx-auto">
        <InvoiceGeneratorClient />
      </div>
    </div>
  );
}
