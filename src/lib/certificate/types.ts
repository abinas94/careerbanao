export type CertificateTemplateId =
  | "achievement"
  | "participation"
  | "appreciation"
  | "completion"
  | "excellence";

export interface CertificateTemplate {
  id: CertificateTemplateId;
  name: string;
  description: string;
  borderColor: string;
  accentColor: string;
  titleText: string;
  bgPattern: "ornate" | "simple" | "modern" | "elegant" | "bold";
}

export interface CertificateData {
  templateId: CertificateTemplateId;
  customBackground: string | null; // base64 data URL or null
  title: string;
  recipientName: string;
  description: string;
  date: string;
  signatory: string;
  signatoryTitle: string;
  organization: string;
}

export interface BulkCertificateConfig {
  templateId: CertificateTemplateId;
  customBackground: string | null;
  title: string;
  description: string; // Use {{name}} as placeholder
  date: string;
  signatory: string;
  signatoryTitle: string;
  organization: string;
  names: string[];
}

export const certificateTemplates: CertificateTemplate[] = [
  {
    id: "achievement",
    name: "Certificate of Achievement",
    description: "For outstanding accomplishments and milestones",
    borderColor: "#b8860b",
    accentColor: "#daa520",
    titleText: "Certificate of Achievement",
    bgPattern: "ornate",
  },
  {
    id: "participation",
    name: "Certificate of Participation",
    description: "For event and workshop participants",
    borderColor: "#1e40af",
    accentColor: "#3b82f6",
    titleText: "Certificate of Participation",
    bgPattern: "simple",
  },
  {
    id: "appreciation",
    name: "Certificate of Appreciation",
    description: "To recognize contributions and efforts",
    borderColor: "#065f46",
    accentColor: "#10b981",
    titleText: "Certificate of Appreciation",
    bgPattern: "modern",
  },
  {
    id: "completion",
    name: "Certificate of Completion",
    description: "For course or training completion",
    borderColor: "#7c3aed",
    accentColor: "#8b5cf6",
    titleText: "Certificate of Completion",
    bgPattern: "elegant",
  },
  {
    id: "excellence",
    name: "Certificate of Excellence",
    description: "For exceptional performance and quality",
    borderColor: "#dc2626",
    accentColor: "#ef4444",
    titleText: "Certificate of Excellence",
    bgPattern: "bold",
  },
];

export const defaultCertificateData: CertificateData = {
  templateId: "achievement",
  customBackground: null,
  title: "Certificate of Achievement",
  recipientName: "",
  description: "in recognition of outstanding performance and dedication",
  date: new Date().toISOString().split("T")[0],
  signatory: "",
  signatoryTitle: "",
  organization: "",
};
