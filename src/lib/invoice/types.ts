import { z } from "zod";

// --- Tax Types ---

export type TaxMode = "gst-intra" | "gst-inter" | "non-gst";

export const GST_RATES = [0, 5, 12, 18, 28] as const;
export type GSTRate = (typeof GST_RATES)[number];

// --- Zod Schemas ---

export const businessDetailsSchema = z.object({
  name: z.string().min(2, "Business name is required"),
  address: z.string().min(5, "Address is required"),
  phone: z.string().optional().or(z.literal("")),
  email: z.string().email("Invalid email").optional().or(z.literal("")),
  gstin: z.string().optional().or(z.literal("")),
});

export const lineItemSchema = z.object({
  id: z.string(),
  description: z.string().min(1, "Description is required"),
  hsnSac: z.string().optional().or(z.literal("")),
  quantity: z.number().min(1, "Quantity must be at least 1"),
  rate: z.number().min(0, "Rate must be positive"),
  gstRate: z.number(),
});

export const invoiceSchema = z.object({
  invoiceNumber: z.string().min(1, "Invoice number is required"),
  invoiceDate: z.string().min(1, "Invoice date is required"),
  dueDate: z.string().optional().or(z.literal("")),
  from: businessDetailsSchema,
  to: businessDetailsSchema,
  taxMode: z.enum(["gst-intra", "gst-inter", "non-gst"]),
  items: z.array(lineItemSchema).min(1, "Add at least one item"),
  notes: z.string().optional().or(z.literal("")),
  bankDetails: z.string().optional().or(z.literal("")),
  terms: z.string().optional().or(z.literal("")),
});

// --- TypeScript Types ---

export type BusinessDetails = z.infer<typeof businessDetailsSchema>;
export type LineItem = z.infer<typeof lineItemSchema>;
export type InvoiceData = z.infer<typeof invoiceSchema>;

// --- Calculated Values ---

export interface InvoiceCalculations {
  subtotal: number;
  cgst: number;
  sgst: number;
  igst: number;
  totalTax: number;
  grandTotal: number;
  itemTotals: { amount: number; tax: number }[];
}

// --- Default Values ---

export const defaultInvoiceData: InvoiceData = {
  invoiceNumber: `INV-${String(Date.now()).slice(-6)}`,
  invoiceDate: new Date().toISOString().split("T")[0],
  dueDate: "",
  from: {
    name: "",
    address: "",
    phone: "",
    email: "",
    gstin: "",
  },
  to: {
    name: "",
    address: "",
    phone: "",
    email: "",
    gstin: "",
  },
  taxMode: "gst-intra",
  items: [
    {
      id: "item-1",
      description: "",
      hsnSac: "",
      quantity: 1,
      rate: 0,
      gstRate: 18,
    },
  ],
  notes: "",
  bankDetails: "",
  terms: "Payment is due within 30 days of the invoice date.",
};
