"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { pdf } from "@react-pdf/renderer";
import JSZip from "jszip";
import { Download, Loader2, ArrowLeft, CheckCircle, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CertificatePDF } from "./certificate-pdf";
import type { BulkCertificateConfig } from "@/lib/certificate/types";

const PDFViewer = dynamic(
  () => import("@react-pdf/renderer").then((mod) => mod.PDFViewer),
  { ssr: false }
);

interface CertificateDownloadProps {
  config: BulkCertificateConfig;
  onBack: () => void;
  onReset: () => void;
}

export function CertificateDownload({ config, onBack, onReset }: CertificateDownloadProps) {
  const [generating, setGenerating] = useState(false);
  const [progress, setProgress] = useState(0);
  const [showPreview, setShowPreview] = useState(false);

  const handleBulkDownload = async () => {
    setGenerating(true);
    setProgress(0);

    try {
      if (config.names.length === 1) {
        // Single certificate — direct PDF download
        const blob = await pdf(
          <CertificatePDF config={config} recipientName={config.names[0]} />
        ).toBlob();
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = `Certificate_${config.names[0].replace(/\s+/g, "_")}.pdf`;
        link.click();
        URL.revokeObjectURL(url);
      } else {
        // Bulk — generate ZIP
        const zip = new JSZip();

        for (let i = 0; i < config.names.length; i++) {
          const name = config.names[i];
          const blob = await pdf(
            <CertificatePDF config={config} recipientName={name} />
          ).toBlob();
          zip.file(`Certificate_${name.replace(/\s+/g, "_")}.pdf`, blob);
          setProgress(Math.round(((i + 1) / config.names.length) * 100));
        }

        const zipBlob = await zip.generateAsync({ type: "blob" });
        const url = URL.createObjectURL(zipBlob);
        const link = document.createElement("a");
        link.href = url;
        link.download = `Certificates_${config.names.length}_recipients.zip`;
        link.click();
        URL.revokeObjectURL(url);
      }
    } catch (error) {
      console.error("Error generating certificates:", error);
      alert("Error generating certificates. Please try again.");
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Summary */}
      <div className="text-center border border-border rounded-lg p-6 bg-muted/30">
        <CheckCircle className="h-12 w-12 text-green-500 mx-auto mb-4" />
        <h3 className="text-xl font-semibold mb-2">Ready to Generate</h3>
        <p className="text-muted-foreground">
          {config.names.length} certificate{config.names.length !== 1 ? "s" : ""} will be generated
          using the <span className="font-medium">{config.title}</span> template.
        </p>
      </div>

      {/* Preview first certificate */}
      <div className="space-y-3">
        <Button
          variant="outline"
          onClick={() => setShowPreview(!showPreview)}
          className="w-full"
        >
          <FileText className="h-4 w-4 mr-2" />
          {showPreview ? "Hide Preview" : `Preview (${config.names[0]})`}
        </Button>

        {showPreview && (
          <div className="border border-border rounded-lg overflow-hidden">
            <PDFViewer
              width="100%"
              height={450}
              showToolbar={false}
              style={{ border: "none" }}
            >
              <CertificatePDF config={config} recipientName={config.names[0]} />
            </PDFViewer>
          </div>
        )}
      </div>

      {/* Download */}
      <div className="space-y-3">
        <Button
          onClick={handleBulkDownload}
          disabled={generating}
          size="lg"
          className="w-full"
        >
          {generating ? (
            <>
              <Loader2 className="h-4 w-4 mr-2 animate-spin" />
              Generating... {progress}%
            </>
          ) : (
            <>
              <Download className="h-4 w-4 mr-2" />
              Download {config.names.length === 1 ? "Certificate" : `ZIP (${config.names.length} certificates)`}
            </>
          )}
        </Button>

        {generating && (
          <div className="w-full bg-muted rounded-full h-2">
            <div
              className="bg-primary h-2 rounded-full transition-all duration-200"
              style={{ width: `${progress}%` }}
            />
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="flex justify-between pt-4 border-t border-border">
        <Button variant="ghost" onClick={onBack}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Change Names
        </Button>
        <Button variant="outline" onClick={onReset}>
          Create New Certificates
        </Button>
      </div>
    </div>
  );
}
