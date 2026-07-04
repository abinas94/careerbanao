"use client";

import { useState, useMemo } from "react";
import dynamic from "next/dynamic";
import { useTranslations } from "next-intl";
import { Download, ArrowLeft, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useResume } from "@/lib/resume/context";
import { TemplateSelector } from "./template-selector";
import { templates, type TemplateId } from "./templates";

// Dynamic import of PDFDownloadLink (no SSR since it uses browser APIs)
const PDFDownloadLink = dynamic(
  () => import("@react-pdf/renderer").then((mod) => mod.PDFDownloadLink),
  { ssr: false }
);

const PDFViewer = dynamic(
  () => import("@react-pdf/renderer").then((mod) => mod.PDFViewer),
  { ssr: false }
);

export function ResumePreview() {
  const t = useTranslations("common");
  const { data, setCurrentStep } = useResume();
  const [selectedTemplate, setSelectedTemplate] = useState<TemplateId>("classic");
  const [showPreview, setShowPreview] = useState(false);

  const template = useMemo(
    () => templates.find((t) => t.id === selectedTemplate)!,
    [selectedTemplate]
  );

  const TemplateComponent = template.component;

  const fileName = `${data.personalInfo.fullName.replace(/\s+/g, "_")}_Resume.pdf`;

  return (
    <div className="space-y-8">
      {/* Template Selection */}
      <div>
        <h3 className="text-lg font-semibold mb-4">Choose a Template</h3>
        <TemplateSelector
          selected={selectedTemplate}
          onSelect={setSelectedTemplate}
        />
      </div>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-3">
        <Button
          variant="outline"
          onClick={() => setShowPreview(!showPreview)}
          className="flex-1"
        >
          {showPreview ? "Hide Preview" : t("preview")}
        </Button>

        <PDFDownloadLink
          document={<TemplateComponent data={data} />}
          fileName={fileName}
          className="flex-1"
        >
          {({ loading }) => (
            <Button className="w-full" disabled={loading}>
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Download className="h-4 w-4 mr-2" />
                  {t("download")} PDF
                </>
              )}
            </Button>
          )}
        </PDFDownloadLink>
      </div>

      {/* PDF Preview */}
      {showPreview && (
        <div className="border border-border rounded-lg overflow-hidden">
          <PDFViewer
            width="100%"
            height={600}
            showToolbar={false}
            style={{ border: "none" }}
          >
            <TemplateComponent data={data} />
          </PDFViewer>
        </div>
      )}

      {/* Back to edit */}
      <div className="pt-4 border-t border-border">
        <Button
          variant="ghost"
          onClick={() => setCurrentStep(0)}
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Edit Resume
        </Button>
      </div>
    </div>
  );
}
