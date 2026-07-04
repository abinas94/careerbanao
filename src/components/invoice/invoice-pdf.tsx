"use client";

import { Document, Page, Text, View, StyleSheet } from "@react-pdf/renderer";
import type { InvoiceData } from "@/lib/invoice/types";
import { calculateInvoice } from "@/lib/invoice/calculations";

const styles = StyleSheet.create({
  page: {
    padding: 40,
    fontSize: 9,
    fontFamily: "Helvetica",
    color: "#333333",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 30,
  },
  invoiceTitle: {
    fontSize: 28,
    fontFamily: "Helvetica-Bold",
    color: "#1e40af",
  },
  invoiceDetails: {
    textAlign: "right",
  },
  invoiceNumber: {
    fontSize: 11,
    fontFamily: "Helvetica-Bold",
    color: "#111827",
  },
  invoiceDate: {
    fontSize: 9,
    color: "#6b7280",
    marginTop: 2,
  },
  parties: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 25,
  },
  partyBlock: {
    width: "45%",
  },
  partyLabel: {
    fontSize: 8,
    fontFamily: "Helvetica-Bold",
    color: "#1e40af",
    textTransform: "uppercase",
    letterSpacing: 0.5,
    marginBottom: 6,
  },
  partyName: {
    fontSize: 11,
    fontFamily: "Helvetica-Bold",
    color: "#111827",
    marginBottom: 3,
  },
  partyText: {
    fontSize: 9,
    color: "#4b5563",
    lineHeight: 1.5,
  },
  table: {
    marginBottom: 20,
  },
  tableHeader: {
    flexDirection: "row",
    backgroundColor: "#1e40af",
    padding: "8 10",
    borderRadius: 3,
  },
  tableHeaderText: {
    color: "#ffffff",
    fontSize: 8,
    fontFamily: "Helvetica-Bold",
    textTransform: "uppercase",
  },
  tableRow: {
    flexDirection: "row",
    padding: "8 10",
    borderBottomWidth: 0.5,
    borderBottomColor: "#e5e7eb",
  },
  tableRowAlt: {
    backgroundColor: "#f9fafb",
  },
  colDesc: { width: "35%" },
  colHsn: { width: "12%" },
  colQty: { width: "10%", textAlign: "center" },
  colRate: { width: "15%", textAlign: "right" },
  colGst: { width: "10%", textAlign: "center" },
  colAmount: { width: "18%", textAlign: "right" },
  colDescNoGst: { width: "45%" },
  colQtyNoGst: { width: "15%", textAlign: "center" },
  colRateNoGst: { width: "20%", textAlign: "right" },
  colAmountNoGst: { width: "20%", textAlign: "right" },
  totalsSection: {
    flexDirection: "row",
    justifyContent: "flex-end",
    marginBottom: 25,
  },
  totalsBlock: {
    width: "40%",
  },
  totalsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: "4 0",
  },
  totalsLabel: {
    fontSize: 9,
    color: "#6b7280",
  },
  totalsValue: {
    fontSize: 9,
    fontFamily: "Helvetica-Bold",
    color: "#111827",
  },
  grandTotal: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: "8 0",
    borderTopWidth: 1,
    borderTopColor: "#1e40af",
    marginTop: 4,
  },
  grandTotalLabel: {
    fontSize: 12,
    fontFamily: "Helvetica-Bold",
    color: "#1e40af",
  },
  grandTotalValue: {
    fontSize: 12,
    fontFamily: "Helvetica-Bold",
    color: "#1e40af",
  },
  footer: {
    marginTop: 20,
  },
  footerSection: {
    marginBottom: 15,
  },
  footerLabel: {
    fontSize: 8,
    fontFamily: "Helvetica-Bold",
    color: "#374151",
    textTransform: "uppercase",
    marginBottom: 4,
  },
  footerText: {
    fontSize: 9,
    color: "#6b7280",
    lineHeight: 1.5,
  },
});

function formatCurrency(amount: number): string {
  return `₹${amount.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

function formatDate(dateStr: string): string {
  if (!dateStr) return "";
  const date = new Date(dateStr);
  return date.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
}

export function InvoicePDF({ data }: { data: InvoiceData }) {
  const calc = calculateInvoice(data);
  const isGst = data.taxMode !== "non-gst";

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.invoiceTitle}>INVOICE</Text>
          <View style={styles.invoiceDetails}>
            <Text style={styles.invoiceNumber}>{data.invoiceNumber}</Text>
            <Text style={styles.invoiceDate}>Date: {formatDate(data.invoiceDate)}</Text>
            {data.dueDate && (
              <Text style={styles.invoiceDate}>Due: {formatDate(data.dueDate)}</Text>
            )}
          </View>
        </View>

        {/* From / To */}
        <View style={styles.parties}>
          <View style={styles.partyBlock}>
            <Text style={styles.partyLabel}>From</Text>
            <Text style={styles.partyName}>{data.from.name}</Text>
            <Text style={styles.partyText}>{data.from.address}</Text>
            {data.from.phone && <Text style={styles.partyText}>Ph: {data.from.phone}</Text>}
            {data.from.email && <Text style={styles.partyText}>{data.from.email}</Text>}
            {isGst && data.from.gstin && (
              <Text style={styles.partyText}>GSTIN: {data.from.gstin}</Text>
            )}
          </View>
          <View style={styles.partyBlock}>
            <Text style={styles.partyLabel}>Bill To</Text>
            <Text style={styles.partyName}>{data.to.name}</Text>
            <Text style={styles.partyText}>{data.to.address}</Text>
            {data.to.phone && <Text style={styles.partyText}>Ph: {data.to.phone}</Text>}
            {data.to.email && <Text style={styles.partyText}>{data.to.email}</Text>}
            {isGst && data.to.gstin && (
              <Text style={styles.partyText}>GSTIN: {data.to.gstin}</Text>
            )}
          </View>
        </View>

        {/* Items Table */}
        <View style={styles.table}>
          {/* Table Header */}
          <View style={styles.tableHeader}>
            {isGst ? (
              <>
                <Text style={[styles.tableHeaderText, styles.colDesc]}>Description</Text>
                <Text style={[styles.tableHeaderText, styles.colHsn]}>HSN/SAC</Text>
                <Text style={[styles.tableHeaderText, styles.colQty]}>Qty</Text>
                <Text style={[styles.tableHeaderText, styles.colRate]}>Rate</Text>
                <Text style={[styles.tableHeaderText, styles.colGst]}>GST %</Text>
                <Text style={[styles.tableHeaderText, styles.colAmount]}>Amount</Text>
              </>
            ) : (
              <>
                <Text style={[styles.tableHeaderText, styles.colDescNoGst]}>Description</Text>
                <Text style={[styles.tableHeaderText, styles.colQtyNoGst]}>Qty</Text>
                <Text style={[styles.tableHeaderText, styles.colRateNoGst]}>Rate</Text>
                <Text style={[styles.tableHeaderText, styles.colAmountNoGst]}>Amount</Text>
              </>
            )}
          </View>

          {/* Table Rows */}
          {data.items.map((item, index) => (
            <View
              key={item.id}
              style={[styles.tableRow, index % 2 === 1 ? styles.tableRowAlt : {}]}
            >
              {isGst ? (
                <>
                  <Text style={styles.colDesc}>{item.description}</Text>
                  <Text style={styles.colHsn}>{item.hsnSac || "-"}</Text>
                  <Text style={styles.colQty}>{item.quantity}</Text>
                  <Text style={styles.colRate}>{formatCurrency(item.rate)}</Text>
                  <Text style={styles.colGst}>{item.gstRate}%</Text>
                  <Text style={styles.colAmount}>{formatCurrency(calc.itemTotals[index].amount)}</Text>
                </>
              ) : (
                <>
                  <Text style={styles.colDescNoGst}>{item.description}</Text>
                  <Text style={styles.colQtyNoGst}>{item.quantity}</Text>
                  <Text style={styles.colRateNoGst}>{formatCurrency(item.rate)}</Text>
                  <Text style={styles.colAmountNoGst}>{formatCurrency(calc.itemTotals[index].amount)}</Text>
                </>
              )}
            </View>
          ))}
        </View>

        {/* Totals */}
        <View style={styles.totalsSection}>
          <View style={styles.totalsBlock}>
            <View style={styles.totalsRow}>
              <Text style={styles.totalsLabel}>Subtotal</Text>
              <Text style={styles.totalsValue}>{formatCurrency(calc.subtotal)}</Text>
            </View>
            {data.taxMode === "gst-intra" && (
              <>
                <View style={styles.totalsRow}>
                  <Text style={styles.totalsLabel}>CGST</Text>
                  <Text style={styles.totalsValue}>{formatCurrency(calc.cgst)}</Text>
                </View>
                <View style={styles.totalsRow}>
                  <Text style={styles.totalsLabel}>SGST</Text>
                  <Text style={styles.totalsValue}>{formatCurrency(calc.sgst)}</Text>
                </View>
              </>
            )}
            {data.taxMode === "gst-inter" && (
              <View style={styles.totalsRow}>
                <Text style={styles.totalsLabel}>IGST</Text>
                <Text style={styles.totalsValue}>{formatCurrency(calc.igst)}</Text>
              </View>
            )}
            <View style={styles.grandTotal}>
              <Text style={styles.grandTotalLabel}>Grand Total</Text>
              <Text style={styles.grandTotalValue}>{formatCurrency(calc.grandTotal)}</Text>
            </View>
          </View>
        </View>

        {/* Footer: Bank Details & Terms */}
        <View style={styles.footer}>
          {data.bankDetails && (
            <View style={styles.footerSection}>
              <Text style={styles.footerLabel}>Bank Details</Text>
              <Text style={styles.footerText}>{data.bankDetails}</Text>
            </View>
          )}
          {data.terms && (
            <View style={styles.footerSection}>
              <Text style={styles.footerLabel}>Terms & Conditions</Text>
              <Text style={styles.footerText}>{data.terms}</Text>
            </View>
          )}
        </View>
      </Page>
    </Document>
  );
}
