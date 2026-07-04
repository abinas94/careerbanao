"use client";

import { useState } from "react";
import { InvoiceForm } from "./invoice-form";
import { InvoicePreview } from "./invoice-preview";
import type { InvoiceData } from "@/lib/invoice/types";

export function InvoiceGeneratorClient() {
  const [invoiceData, setInvoiceData] = useState<InvoiceData | null>(null);

  const handleSubmit = (data: InvoiceData) => {
    setInvoiceData(data);
  };

  const handleBack = () => {
    setInvoiceData(null);
  };

  if (invoiceData) {
    return <InvoicePreview data={invoiceData} onBack={handleBack} />;
  }

  return <InvoiceForm onSubmit={handleSubmit} initialData={invoiceData || undefined} />;
}
