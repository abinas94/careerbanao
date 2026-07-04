"use client";

import { useEffect } from "react";
import { useForm, useFieldArray, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Plus, Trash2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  invoiceSchema,
  type InvoiceData,
  GST_RATES,
  defaultInvoiceData,
} from "@/lib/invoice/types";
import { calculateInvoice, formatCurrencyShort } from "@/lib/invoice/calculations";

interface InvoiceFormProps {
  onSubmit: (data: InvoiceData) => void;
  initialData?: InvoiceData;
}

export function InvoiceForm({ onSubmit, initialData }: InvoiceFormProps) {
  const {
    register,
    handleSubmit,
    control,
    setValue,
    formState: { errors },
  } = useForm<InvoiceData>({
    resolver: zodResolver(invoiceSchema),
    defaultValues: initialData || defaultInvoiceData,
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "items",
  });

  const watchedItems = useWatch({ control, name: "items" });
  const watchedTaxMode = useWatch({ control, name: "taxMode" });

  // Calculate totals in real-time
  const calculations = calculateInvoice({
    ...(initialData || defaultInvoiceData),
    items: watchedItems || [],
    taxMode: watchedTaxMode || "gst-intra",
  });

  const addItem = () => {
    append({
      id: Date.now().toString(),
      description: "",
      hsnSac: "",
      quantity: 1,
      rate: 0,
      gstRate: 18,
    });
  };

  // Save "from" details to localStorage
  const handleFormSubmit = (data: InvoiceData) => {
    try {
      localStorage.setItem("careerbanao_invoice_from", JSON.stringify(data.from));
    } catch {}
    onSubmit(data);
  };

  // Load saved "from" details
  useEffect(() => {
    try {
      const saved = localStorage.getItem("careerbanao_invoice_from");
      if (saved && !initialData) {
        const from = JSON.parse(saved);
        setValue("from.name", from.name || "");
        setValue("from.address", from.address || "");
        setValue("from.phone", from.phone || "");
        setValue("from.email", from.email || "");
        setValue("from.gstin", from.gstin || "");
      }
    } catch {}
  }, [setValue, initialData]);

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-8">
      {/* Invoice Details */}
      <section className="space-y-4">
        <h3 className="text-lg font-semibold border-b border-border pb-2">Invoice Details</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="space-y-2">
            <Label>Invoice Number *</Label>
            <Input {...register("invoiceNumber")} placeholder="INV-001" />
            {errors.invoiceNumber && (
              <p className="text-sm text-destructive">{errors.invoiceNumber.message}</p>
            )}
          </div>
          <div className="space-y-2">
            <Label>Invoice Date *</Label>
            <Input type="date" {...register("invoiceDate")} />
            {errors.invoiceDate && (
              <p className="text-sm text-destructive">{errors.invoiceDate.message}</p>
            )}
          </div>
          <div className="space-y-2">
            <Label>Due Date</Label>
            <Input type="date" {...register("dueDate")} />
          </div>
        </div>
      </section>

      {/* Tax Mode */}
      <section className="space-y-4">
        <h3 className="text-lg font-semibold border-b border-border pb-2">Tax Type</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            { value: "gst-intra", label: "GST (Intra-State)", desc: "CGST + SGST" },
            { value: "gst-inter", label: "GST (Inter-State)", desc: "IGST" },
            { value: "non-gst", label: "Non-GST", desc: "No tax" },
          ].map((option) => (
            <label
              key={option.value}
              className={cn(
                "flex flex-col p-3 rounded-lg border cursor-pointer transition-all",
                watchedTaxMode === option.value
                  ? "border-primary bg-primary/5 ring-1 ring-primary"
                  : "border-border hover:border-muted-foreground"
              )}
            >
              <input
                type="radio"
                value={option.value}
                {...register("taxMode")}
                className="sr-only"
              />
              <span className="text-sm font-medium">{option.label}</span>
              <span className="text-xs text-muted-foreground">{option.desc}</span>
            </label>
          ))}
        </div>
      </section>

      {/* From / To */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* From */}
        <section className="space-y-4">
          <h3 className="text-lg font-semibold border-b border-border pb-2">From (Your Business)</h3>
          <div className="space-y-3">
            <div className="space-y-2">
              <Label>Business Name *</Label>
              <Input {...register("from.name")} placeholder="Your Business Name" />
              {errors.from?.name && (
                <p className="text-sm text-destructive">{errors.from.name.message}</p>
              )}
            </div>
            <div className="space-y-2">
              <Label>Address *</Label>
              <Textarea {...register("from.address")} placeholder="Full address" rows={2} />
              {errors.from?.address && (
                <p className="text-sm text-destructive">{errors.from.address.message}</p>
              )}
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-2">
                <Label>Phone</Label>
                <Input {...register("from.phone")} placeholder="+91..." />
              </div>
              <div className="space-y-2">
                <Label>Email</Label>
                <Input {...register("from.email")} placeholder="you@email.com" />
              </div>
            </div>
            {watchedTaxMode !== "non-gst" && (
              <div className="space-y-2">
                <Label>GSTIN</Label>
                <Input {...register("from.gstin")} placeholder="22AAAAA0000A1Z5" />
              </div>
            )}
          </div>
        </section>

        {/* To */}
        <section className="space-y-4">
          <h3 className="text-lg font-semibold border-b border-border pb-2">To (Client)</h3>
          <div className="space-y-3">
            <div className="space-y-2">
              <Label>Client Name *</Label>
              <Input {...register("to.name")} placeholder="Client / Company Name" />
              {errors.to?.name && (
                <p className="text-sm text-destructive">{errors.to.name.message}</p>
              )}
            </div>
            <div className="space-y-2">
              <Label>Address *</Label>
              <Textarea {...register("to.address")} placeholder="Client address" rows={2} />
              {errors.to?.address && (
                <p className="text-sm text-destructive">{errors.to.address.message}</p>
              )}
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-2">
                <Label>Phone</Label>
                <Input {...register("to.phone")} placeholder="+91..." />
              </div>
              <div className="space-y-2">
                <Label>Email</Label>
                <Input {...register("to.email")} placeholder="client@email.com" />
              </div>
            </div>
            {watchedTaxMode !== "non-gst" && (
              <div className="space-y-2">
                <Label>GSTIN</Label>
                <Input {...register("to.gstin")} placeholder="22AAAAA0000A1Z5" />
              </div>
            )}
          </div>
        </section>
      </div>

      {/* Line Items */}
      <section className="space-y-4">
        <h3 className="text-lg font-semibold border-b border-border pb-2">Items</h3>

        {/* Table Header (desktop) */}
        <div className="hidden md:grid md:grid-cols-12 gap-2 text-xs font-medium text-muted-foreground px-1">
          <div className="col-span-4">Description</div>
          {watchedTaxMode !== "non-gst" && <div className="col-span-1">HSN/SAC</div>}
          <div className="col-span-1">Qty</div>
          <div className="col-span-2">Rate (₹)</div>
          {watchedTaxMode !== "non-gst" && <div className="col-span-1">GST %</div>}
          <div className="col-span-2">Amount</div>
          <div className="col-span-1"></div>
        </div>

        {fields.map((field, index) => {
          const itemAmount = (watchedItems?.[index]?.quantity || 0) * (watchedItems?.[index]?.rate || 0);

          return (
            <div key={field.id} className="grid grid-cols-1 md:grid-cols-12 gap-2 p-3 md:p-1 border md:border-0 border-border rounded-lg">
              <div className="col-span-4 space-y-1">
                <Label className="md:hidden text-xs">Description</Label>
                <Input
                  {...register(`items.${index}.description`)}
                  placeholder="Item description"
                />
                {errors.items?.[index]?.description && (
                  <p className="text-xs text-destructive">{errors.items[index]?.description?.message}</p>
                )}
              </div>

              {watchedTaxMode !== "non-gst" && (
                <div className="col-span-1 space-y-1">
                  <Label className="md:hidden text-xs">HSN/SAC</Label>
                  <Input
                    {...register(`items.${index}.hsnSac`)}
                    placeholder="Code"
                  />
                </div>
              )}

              <div className="col-span-1 space-y-1">
                <Label className="md:hidden text-xs">Qty</Label>
                <Input
                  type="number"
                  min={1}
                  {...register(`items.${index}.quantity`, { valueAsNumber: true })}
                />
              </div>

              <div className="col-span-2 space-y-1">
                <Label className="md:hidden text-xs">Rate (₹)</Label>
                <Input
                  type="number"
                  min={0}
                  step="0.01"
                  {...register(`items.${index}.rate`, { valueAsNumber: true })}
                />
              </div>

              {watchedTaxMode !== "non-gst" && (
                <div className="col-span-1 space-y-1">
                  <Label className="md:hidden text-xs">GST %</Label>
                  <select
                    {...register(`items.${index}.gstRate`, { valueAsNumber: true })}
                    className="flex h-10 w-full rounded-md border border-input bg-background px-2 py-2 text-sm"
                  >
                    {GST_RATES.map((rate) => (
                      <option key={rate} value={rate}>{rate}%</option>
                    ))}
                  </select>
                </div>
              )}

              <div className="col-span-2 flex items-center">
                <span className="text-sm font-medium">
                  {formatCurrencyShort(itemAmount)}
                </span>
              </div>

              <div className="col-span-1 flex items-center justify-end">
                {fields.length > 1 && (
                  <button
                    type="button"
                    onClick={() => remove(index)}
                    className="text-muted-foreground hover:text-destructive transition-colors p-1"
                    aria-label="Remove item"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
          );
        })}

        <Button type="button" variant="outline" onClick={addItem} className="w-full">
          <Plus className="h-4 w-4 mr-2" />
          Add Item
        </Button>
      </section>

      {/* Totals */}
      <section className="border border-border rounded-lg p-4 bg-muted/30">
        <div className="max-w-xs ml-auto space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Subtotal</span>
            <span className="font-medium">{formatCurrencyShort(calculations.subtotal)}</span>
          </div>
          {watchedTaxMode === "gst-intra" && (
            <>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">CGST</span>
                <span>{formatCurrencyShort(calculations.cgst)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">SGST</span>
                <span>{formatCurrencyShort(calculations.sgst)}</span>
              </div>
            </>
          )}
          {watchedTaxMode === "gst-inter" && (
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">IGST</span>
              <span>{formatCurrencyShort(calculations.igst)}</span>
            </div>
          )}
          {watchedTaxMode !== "non-gst" && (
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Total Tax</span>
              <span>{formatCurrencyShort(calculations.totalTax)}</span>
            </div>
          )}
          <div className="flex justify-between text-base font-bold border-t border-border pt-2 mt-2">
            <span>Grand Total</span>
            <span>{formatCurrencyShort(calculations.grandTotal)}</span>
          </div>
        </div>
      </section>

      {/* Notes & Bank Details */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label>Bank Details (optional)</Label>
          <Textarea
            {...register("bankDetails")}
            placeholder="Account Name: ...&#10;Account No: ...&#10;IFSC: ...&#10;Bank: ..."
            rows={4}
          />
        </div>
        <div className="space-y-2">
          <Label>Notes / Terms</Label>
          <Textarea
            {...register("terms")}
            placeholder="Payment terms, notes for the client..."
            rows={4}
          />
        </div>
      </section>

      {/* Submit */}
      <div className="flex justify-end pt-4">
        <Button type="submit" size="lg">
          Generate Invoice PDF →
        </Button>
      </div>
    </form>
  );
}
