import type { InvoiceData, InvoiceCalculations } from "./types";

export function calculateInvoice(data: InvoiceData): InvoiceCalculations {
  const itemTotals = data.items.map((item) => {
    const amount = item.quantity * item.rate;
    let tax = 0;

    if (data.taxMode !== "non-gst") {
      tax = (amount * item.gstRate) / 100;
    }

    return { amount, tax };
  });

  const subtotal = itemTotals.reduce((sum, item) => sum + item.amount, 0);
  const totalTax = itemTotals.reduce((sum, item) => sum + item.tax, 0);

  let cgst = 0;
  let sgst = 0;
  let igst = 0;

  if (data.taxMode === "gst-intra") {
    // Intra-state: split tax equally into CGST and SGST
    cgst = totalTax / 2;
    sgst = totalTax / 2;
  } else if (data.taxMode === "gst-inter") {
    // Inter-state: full tax as IGST
    igst = totalTax;
  }
  // non-gst: all tax values stay 0

  const grandTotal = subtotal + totalTax;

  return {
    subtotal,
    cgst,
    sgst,
    igst,
    totalTax,
    grandTotal,
    itemTotals,
  };
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 2,
  }).format(amount);
}

export function formatCurrencyShort(amount: number): string {
  return `₹${amount.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}
