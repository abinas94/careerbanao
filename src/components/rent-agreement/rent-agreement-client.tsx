"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Download, Loader2, Eye } from "lucide-react";
import { Document, Page, Text, View, StyleSheet } from "@react-pdf/renderer";

const PDFDownloadLink = dynamic(
  () => import("@react-pdf/renderer").then((mod) => mod.PDFDownloadLink),
  { ssr: false }
);

const PDFViewer = dynamic(
  () => import("@react-pdf/renderer").then((mod) => mod.PDFViewer),
  { ssr: false }
);

interface RentAgreementData {
  landlordName: string;
  landlordAddress: string;
  tenantName: string;
  tenantAddress: string;
  propertyAddress: string;
  monthlyRent: string;
  securityDeposit: string;
  startDate: string;
  duration: string;
  city: string;
  state: string;
}

const pdfStyles = StyleSheet.create({
  page: { padding: 50, fontSize: 11, fontFamily: "Helvetica", lineHeight: 1.8 },
  title: { fontSize: 18, fontFamily: "Helvetica-Bold", textAlign: "center", marginBottom: 20 },
  subtitle: { fontSize: 12, textAlign: "center", color: "#555", marginBottom: 30 },
  section: { marginBottom: 15 },
  sectionTitle: { fontSize: 12, fontFamily: "Helvetica-Bold", marginBottom: 8 },
  text: { fontSize: 10, color: "#333", lineHeight: 1.8 },
  bold: { fontFamily: "Helvetica-Bold" },
  signatureSection: { marginTop: 50, flexDirection: "row", justifyContent: "space-between" },
  signatureBlock: { width: "40%" },
  signatureLine: { borderBottomWidth: 1, borderBottomColor: "#333", marginBottom: 5, marginTop: 40 },
  signatureLabel: { fontSize: 9, color: "#666" },
});

function RentAgreementPDF({ data }: { data: RentAgreementData }) {
  const formatDate = (dateStr: string) => {
    if (!dateStr) return "___________";
    return new Date(dateStr).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
  };

  const endDate = () => {
    if (!data.startDate || !data.duration) return "___________";
    const start = new Date(data.startDate);
    start.setMonth(start.getMonth() + parseInt(data.duration));
    return start.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
  };

  return (
    <Document>
      <Page size="A4" style={pdfStyles.page}>
        <Text style={pdfStyles.title}>RENT AGREEMENT</Text>
        <Text style={pdfStyles.subtitle}>
          (Under Section 17 of the Indian Registration Act, 1908)
        </Text>

        <View style={pdfStyles.section}>
          <Text style={pdfStyles.text}>
            This Rent Agreement is made and executed on{" "}
            <Text style={pdfStyles.bold}>{formatDate(data.startDate)}</Text> at{" "}
            <Text style={pdfStyles.bold}>{data.city || "___________"}, {data.state || "___________"}</Text>.
          </Text>
        </View>

        <View style={pdfStyles.section}>
          <Text style={pdfStyles.sectionTitle}>BETWEEN:</Text>
          <Text style={pdfStyles.text}>
            <Text style={pdfStyles.bold}>{data.landlordName || "___________"}</Text>, residing at{" "}
            {data.landlordAddress || "___________"}, hereinafter referred to as the{" "}
            <Text style={pdfStyles.bold}>&quot;LANDLORD&quot;</Text> (First Party).
          </Text>
          <Text style={pdfStyles.text}>{"\n"}AND{"\n"}</Text>
          <Text style={pdfStyles.text}>
            <Text style={pdfStyles.bold}>{data.tenantName || "___________"}</Text>, residing at{" "}
            {data.tenantAddress || "___________"}, hereinafter referred to as the{" "}
            <Text style={pdfStyles.bold}>&quot;TENANT&quot;</Text> (Second Party).
          </Text>
        </View>

        <View style={pdfStyles.section}>
          <Text style={pdfStyles.sectionTitle}>PROPERTY DETAILS:</Text>
          <Text style={pdfStyles.text}>
            The Landlord hereby lets out the premises situated at:{"\n"}
            <Text style={pdfStyles.bold}>{data.propertyAddress || "___________"}</Text>
          </Text>
        </View>

        <View style={pdfStyles.section}>
          <Text style={pdfStyles.sectionTitle}>TERMS AND CONDITIONS:</Text>
          <Text style={pdfStyles.text}>
            1. The monthly rent for the said premises shall be Rs.{" "}
            <Text style={pdfStyles.bold}>{data.monthlyRent || "___________"}</Text>/- (Rupees{" "}
            {data.monthlyRent ? `${numberToWords(parseInt(data.monthlyRent))} only` : "___________"}).
          </Text>
          <Text style={pdfStyles.text}>
            {"\n"}2. The Tenant has deposited a sum of Rs.{" "}
            <Text style={pdfStyles.bold}>{data.securityDeposit || "___________"}</Text>/- as security deposit, refundable at the time of vacating.
          </Text>
          <Text style={pdfStyles.text}>
            {"\n"}3. The period of tenancy shall be{" "}
            <Text style={pdfStyles.bold}>{data.duration || "___"} months</Text>, commencing from{" "}
            <Text style={pdfStyles.bold}>{formatDate(data.startDate)}</Text> and ending on{" "}
            <Text style={pdfStyles.bold}>{endDate()}</Text>.
          </Text>
          <Text style={pdfStyles.text}>
            {"\n"}4. The rent shall be paid on or before the 5th of every month.
          </Text>
          <Text style={pdfStyles.text}>
            {"\n"}5. The Tenant shall not sublet the premises or any part thereof.
          </Text>
          <Text style={pdfStyles.text}>
            {"\n"}6. The Tenant shall use the premises for residential purposes only.
          </Text>
          <Text style={pdfStyles.text}>
            {"\n"}7. Either party may terminate this agreement by giving one month&apos;s written notice.
          </Text>
          <Text style={pdfStyles.text}>
            {"\n"}8. The Tenant shall maintain the premises in good condition and shall be responsible for minor repairs.
          </Text>
          <Text style={pdfStyles.text}>
            {"\n"}9. The Landlord shall be responsible for structural repairs and maintenance of the property.
          </Text>
          <Text style={pdfStyles.text}>
            {"\n"}10. Electricity, water, and maintenance charges shall be borne by the Tenant.
          </Text>
        </View>

        <View style={pdfStyles.signatureSection}>
          <View style={pdfStyles.signatureBlock}>
            <View style={pdfStyles.signatureLine} />
            <Text style={pdfStyles.signatureLabel}>Landlord Signature</Text>
            <Text style={pdfStyles.text}>{data.landlordName || "___________"}</Text>
          </View>
          <View style={pdfStyles.signatureBlock}>
            <View style={pdfStyles.signatureLine} />
            <Text style={pdfStyles.signatureLabel}>Tenant Signature</Text>
            <Text style={pdfStyles.text}>{data.tenantName || "___________"}</Text>
          </View>
        </View>

        <View style={{ marginTop: 40 }}>
          <Text style={pdfStyles.sectionTitle}>WITNESSES:</Text>
          <View style={pdfStyles.signatureSection}>
            <View style={pdfStyles.signatureBlock}>
              <View style={pdfStyles.signatureLine} />
              <Text style={pdfStyles.signatureLabel}>Witness 1 (Name & Sign)</Text>
            </View>
            <View style={pdfStyles.signatureBlock}>
              <View style={pdfStyles.signatureLine} />
              <Text style={pdfStyles.signatureLabel}>Witness 2 (Name & Sign)</Text>
            </View>
          </View>
        </View>
      </Page>
    </Document>
  );
}

function numberToWords(num: number): string {
  if (num === 0) return "zero";
  const ones = ["", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine",
    "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen"];
  const tens = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];

  function convert(n: number): string {
    if (n < 20) return ones[n];
    if (n < 100) return tens[Math.floor(n / 10)] + (n % 10 ? " " + ones[n % 10] : "");
    if (n < 1000) return ones[Math.floor(n / 100)] + " hundred" + (n % 100 ? " and " + convert(n % 100) : "");
    if (n < 100000) return convert(Math.floor(n / 1000)) + " thousand" + (n % 1000 ? " " + convert(n % 1000) : "");
    if (n < 10000000) return convert(Math.floor(n / 100000)) + " lakh" + (n % 100000 ? " " + convert(n % 100000) : "");
    return convert(Math.floor(n / 10000000)) + " crore" + (n % 10000000 ? " " + convert(n % 10000000) : "");
  }

  return convert(num);
}

export function RentAgreementClient() {
  const [data, setData] = useState<RentAgreementData>({
    landlordName: "",
    landlordAddress: "",
    tenantName: "",
    tenantAddress: "",
    propertyAddress: "",
    monthlyRent: "",
    securityDeposit: "",
    startDate: new Date().toISOString().split("T")[0],
    duration: "11",
    city: "",
    state: "",
  });
  const [showPreview, setShowPreview] = useState(false);
  const [generated, setGenerated] = useState(false);

  const updateField = (field: keyof RentAgreementData, value: string) => {
    setData((prev) => ({ ...prev, [field]: value }));
  };

  const handleGenerate = () => {
    if (!data.landlordName || !data.tenantName || !data.propertyAddress || !data.monthlyRent) {
      alert("Please fill in landlord name, tenant name, property address, and rent amount.");
      return;
    }
    setGenerated(true);
  };

  const fileName = `Rent_Agreement_${data.tenantName.replace(/\s+/g, "_") || "draft"}.pdf`;

  return (
    <div className="space-y-8">
      {/* Form */}
      <div className="border border-border rounded-lg p-6 bg-card space-y-6">
        {/* Landlord */}
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground mb-3">Landlord (Owner)</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Name *</Label>
              <Input value={data.landlordName} onChange={(e) => updateField("landlordName", e.target.value)} placeholder="Full name" />
            </div>
            <div className="space-y-2">
              <Label>Address</Label>
              <Input value={data.landlordAddress} onChange={(e) => updateField("landlordAddress", e.target.value)} placeholder="Permanent address" />
            </div>
          </div>
        </div>

        {/* Tenant */}
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground mb-3">Tenant</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Name *</Label>
              <Input value={data.tenantName} onChange={(e) => updateField("tenantName", e.target.value)} placeholder="Full name" />
            </div>
            <div className="space-y-2">
              <Label>Current Address</Label>
              <Input value={data.tenantAddress} onChange={(e) => updateField("tenantAddress", e.target.value)} placeholder="Current address" />
            </div>
          </div>
        </div>

        {/* Property */}
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground mb-3">Property Details</h3>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>Property Address *</Label>
              <Textarea value={data.propertyAddress} onChange={(e) => updateField("propertyAddress", e.target.value)} placeholder="Full address of the rented property" rows={2} />
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="space-y-2">
                <Label>Monthly Rent (₹) *</Label>
                <Input type="number" value={data.monthlyRent} onChange={(e) => updateField("monthlyRent", e.target.value)} placeholder="15000" />
              </div>
              <div className="space-y-2">
                <Label>Security Deposit (₹)</Label>
                <Input type="number" value={data.securityDeposit} onChange={(e) => updateField("securityDeposit", e.target.value)} placeholder="30000" />
              </div>
              <div className="space-y-2">
                <Label>Start Date</Label>
                <Input type="date" value={data.startDate} onChange={(e) => updateField("startDate", e.target.value)} />
              </div>
              <div className="space-y-2">
                <Label>Duration (months)</Label>
                <Input type="number" value={data.duration} onChange={(e) => updateField("duration", e.target.value)} placeholder="11" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>City</Label>
                <Input value={data.city} onChange={(e) => updateField("city", e.target.value)} placeholder="Mumbai" />
              </div>
              <div className="space-y-2">
                <Label>State</Label>
                <Input value={data.state} onChange={(e) => updateField("state", e.target.value)} placeholder="Maharashtra" />
              </div>
            </div>
          </div>
        </div>

        <Button onClick={handleGenerate} className="w-full" size="lg">
          Generate Rent Agreement
        </Button>
      </div>

      {/* Output */}
      {generated && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <Button variant="outline" onClick={() => setShowPreview(!showPreview)} className="flex-1">
              <Eye className="h-4 w-4 mr-2" />
              {showPreview ? "Hide Preview" : "Preview PDF"}
            </Button>
            <PDFDownloadLink
              document={<RentAgreementPDF data={data} />}
              fileName={fileName}
              className="flex-1"
            >
              {({ loading }) => (
                <Button className="w-full" disabled={loading}>
                  {loading ? (
                    <><Loader2 className="h-4 w-4 mr-2 animate-spin" />Generating...</>
                  ) : (
                    <><Download className="h-4 w-4 mr-2" />Download PDF</>
                  )}
                </Button>
              )}
            </PDFDownloadLink>
          </div>

          {showPreview && (
            <div className="border border-border rounded-lg overflow-hidden">
              <PDFViewer width="100%" height={600} showToolbar={false} style={{ border: "none" }}>
                <RentAgreementPDF data={data} />
              </PDFViewer>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
