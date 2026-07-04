import { useTranslations } from "next-intl";
import type { Metadata } from "next";
import { CertificateMakerClient } from "@/components/certificate/certificate-maker-client";

export const metadata: Metadata = {
  title: "Free Certificate Maker - Bulk Certificates from CSV",
  description: "Create professional certificates in bulk. Upload names from CSV, choose from 5 templates or upload custom background. Download as ZIP. Perfect for schools and organizations.",
  keywords: ["certificate maker", "bulk certificate generator", "free certificate", "school certificate", "participation certificate", "CSV certificate"],
};

export default function CertificateMakerPage() {
  const t = useTranslations("nav");

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-8">
        <h1 className="text-3xl md:text-4xl font-bold mb-2">
          {t("certificateMaker")}
        </h1>
        <p className="text-muted-foreground">
          Create certificates in bulk. Choose a template, upload names, and download all at once.
        </p>
      </div>
      <div className="max-w-4xl mx-auto">
        <CertificateMakerClient />
      </div>
    </div>
  );
}
