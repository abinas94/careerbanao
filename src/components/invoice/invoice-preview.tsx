"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { Download, ArrowLeft, Loader2, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { InvoicePDF } from "./invoice-pdf";
import type { InvoiceData } from "@/lib/invoice/types";

const PDFDownloadLink = dynamic(
  () => import("@react-pdf/renderer").then((mod) => mod.PDFDownloadLink),
  { ssr: false }
);

const PDFViewer = dynamic(
  () => import("@react-pdf/renderer").then((mod) => mod.PDFViewer),
  { ssr: false }
);

interface InvoicePreviewProps {
  data: InvoiceData;
  onBack: () => void;
}

export function InvoicePreview({ data, onBack }: InvoicePreviewProps) {
  const [showPreview, setShowPreview] = useState(false);

  const fileName = `${data.invoiceNumber.replace(/\s+/g, "_")}_${data.to.name.replace(/\s+/g, "_")}.pdf`;

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h3 className="text-xl font-semibold mb-2">Invoice Ready!</h3>
        <p className="text-muted-foreground text-sm">
          Your invoice {data.invoiceNumber} for {data.to.name} has been generated.
        </p>
      </div>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
        <Button
          variant="outline"
          onClick={() => setShowPreview(!showPreview)}
          className="flex-1"
        >
          <Eye className="h-4 w-4 mr-2" />
          {showPreview ? "Hide Preview" : "Preview"}
        </Button>

        <PDFDownloadLink
          document={<InvoicePDF data={data} />}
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
                  Download PDF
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
            <InvoicePDF data={data} />
          </PDFViewer>
        </div>
      )}

      {/* Back */}
      <div className="pt-4 border-t border-border">
        <Button variant="ghost" onClick={onBack}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Edit Invoice
        </Button>
      </div>
    </div>
  );
}
