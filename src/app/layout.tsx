import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "CareerBanao - From Resume to First Salary | Free Online Tools",
    template: "%s | CareerBanao",
  },
  description:
    "Build ATS-friendly resumes, write cover letters, calculate salary, generate GST invoices — in Hindi & English. Free tools for Indian students, job seekers & freelancers.",
  keywords: [
    "resume builder",
    "cover letter generator",
    "salary calculator India",
    "invoice generator",
    "certificate maker",
    "rent agreement",
    "income tax calculator",
    "free tools",
    "Hindi",
    "India",
    "GST invoice",
    "ATS resume",
    "CTC to in-hand",
  ],
  metadataBase: new URL("https://careerbanao.in"),
  openGraph: {
    title: "CareerBanao - From Resume to First Salary",
    description:
      "Free online tools for Indian students & professionals. Resume builder, salary calculator, invoice generator & more — in Hindi & English.",
    siteName: "CareerBanao",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "CareerBanao - From Resume to First Salary",
    description:
      "Free online tools for Indian students & professionals. Resume builder, salary calculator, invoice generator & more.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
