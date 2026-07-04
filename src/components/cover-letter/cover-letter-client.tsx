"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Copy, Check, Download } from "lucide-react";
import { cn } from "@/lib/utils";

interface CoverLetterData {
  name: string;
  email: string;
  phone: string;
  position: string;
  company: string;
  hiringManager: string;
  skills: string;
  experience: string;
  whyCompany: string;
}

type Tone = "professional" | "enthusiastic" | "concise";

function generateCoverLetter(data: CoverLetterData, tone: Tone): string {
  const date = new Date().toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const greeting = data.hiringManager
    ? `Dear ${data.hiringManager},`
    : "Dear Hiring Manager,";

  const openings: Record<Tone, string> = {
    professional: `I am writing to express my interest in the ${data.position} position at ${data.company}. With my background in ${data.skills}, I am confident in my ability to contribute effectively to your team.`,
    enthusiastic: `I am thrilled to apply for the ${data.position} role at ${data.company}! The opportunity to bring my expertise in ${data.skills} to your innovative team is exactly what I've been looking for.`,
    concise: `I am applying for the ${data.position} position at ${data.company}. My skills in ${data.skills} make me a strong fit for this role.`,
  };

  const bodies: Record<Tone, string> = {
    professional: `${data.experience ? `In my previous experience, ${data.experience}` : "Throughout my career, I have developed strong skills that align well with this position."} I am particularly drawn to ${data.company}${data.whyCompany ? ` because ${data.whyCompany}` : " and the values it represents"}.\n\nI am eager to bring my skills and dedication to your organization and contribute to its continued success.`,
    enthusiastic: `${data.experience ? `Here's what excites me most — ${data.experience}` : "I bring a passion for excellence and a track record of delivering results."} What draws me to ${data.company}${data.whyCompany ? ` is that ${data.whyCompany}` : " is the incredible work your team is doing"}.\n\nI would love the opportunity to contribute my energy and skills to help ${data.company} achieve even greater heights!`,
    concise: `${data.experience ? data.experience : "I have relevant experience that aligns with this role."}${data.whyCompany ? ` I want to join ${data.company} because ${data.whyCompany}.` : ""}`,
  };

  const closings: Record<Tone, string> = {
    professional: `I would welcome the opportunity to discuss how my qualifications align with your needs. I am available for an interview at your convenience.\n\nThank you for considering my application.`,
    enthusiastic: `I'd love to chat about how I can add value to your team! I'm available anytime for a conversation.\n\nThank you for this exciting opportunity!`,
    concise: `I look forward to discussing this opportunity. Available for an interview at your convenience.\n\nThank you.`,
  };

  return `${date}

${greeting}

${openings[tone]}

${bodies[tone]}

${closings[tone]}

Sincerely,
${data.name}
${data.email}${data.phone ? `\n${data.phone}` : ""}`;
}

export function CoverLetterClient() {
  const [formData, setFormData] = useState<CoverLetterData>({
    name: "",
    email: "",
    phone: "",
    position: "",
    company: "",
    hiringManager: "",
    skills: "",
    experience: "",
    whyCompany: "",
  });
  const [tone, setTone] = useState<Tone>("professional");
  const [generated, setGenerated] = useState("");
  const [copied, setCopied] = useState(false);

  const updateField = (field: keyof CoverLetterData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleGenerate = () => {
    if (!formData.name || !formData.position || !formData.company) {
      alert("Please fill in your name, position, and company name.");
      return;
    }
    const letter = generateCoverLetter(formData, tone);
    setGenerated(letter);
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(generated);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([generated], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `Cover_Letter_${formData.company.replace(/\s+/g, "_")}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-8">
      {/* Form */}
      <div className="border border-border rounded-lg p-6 bg-card space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>Your Name *</Label>
            <Input
              value={formData.name}
              onChange={(e) => updateField("name", e.target.value)}
              placeholder="Rahul Sharma"
            />
          </div>
          <div className="space-y-2">
            <Label>Email</Label>
            <Input
              value={formData.email}
              onChange={(e) => updateField("email", e.target.value)}
              placeholder="rahul@email.com"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>Position Applying For *</Label>
            <Input
              value={formData.position}
              onChange={(e) => updateField("position", e.target.value)}
              placeholder="Software Developer"
            />
          </div>
          <div className="space-y-2">
            <Label>Company Name *</Label>
            <Input
              value={formData.company}
              onChange={(e) => updateField("company", e.target.value)}
              placeholder="Google, TCS, etc."
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>Hiring Manager Name (optional)</Label>
            <Input
              value={formData.hiringManager}
              onChange={(e) => updateField("hiringManager", e.target.value)}
              placeholder="Mr. Verma"
            />
          </div>
          <div className="space-y-2">
            <Label>Phone (optional)</Label>
            <Input
              value={formData.phone}
              onChange={(e) => updateField("phone", e.target.value)}
              placeholder="+91 98765 43210"
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label>Key Skills (comma separated)</Label>
          <Input
            value={formData.skills}
            onChange={(e) => updateField("skills", e.target.value)}
            placeholder="React, Node.js, Python, Communication"
          />
        </div>

        <div className="space-y-2">
          <Label>Relevant Experience (brief)</Label>
          <Textarea
            value={formData.experience}
            onChange={(e) => updateField("experience", e.target.value)}
            placeholder="I built a full-stack e-commerce platform handling 5000+ orders/month during my internship at XYZ..."
            rows={3}
          />
        </div>

        <div className="space-y-2">
          <Label>Why this company? (optional)</Label>
          <Input
            value={formData.whyCompany}
            onChange={(e) => updateField("whyCompany", e.target.value)}
            placeholder="their focus on AI innovation, great engineering culture..."
          />
        </div>

        {/* Tone */}
        <div className="space-y-2">
          <Label>Tone</Label>
          <div className="grid grid-cols-3 gap-3">
            {([
              { value: "professional", label: "Professional", desc: "Formal & polished" },
              { value: "enthusiastic", label: "Enthusiastic", desc: "Energetic & eager" },
              { value: "concise", label: "Concise", desc: "Short & direct" },
            ] as const).map((option) => (
              <label
                key={option.value}
                className={cn(
                  "p-3 rounded-lg border cursor-pointer transition-all text-center",
                  tone === option.value
                    ? "border-primary bg-primary/5 ring-1 ring-primary"
                    : "border-border hover:border-muted-foreground"
                )}
              >
                <input
                  type="radio"
                  name="tone"
                  value={option.value}
                  checked={tone === option.value}
                  onChange={() => setTone(option.value)}
                  className="sr-only"
                />
                <span className="text-sm font-medium block">{option.label}</span>
                <span className="text-xs text-muted-foreground">{option.desc}</span>
              </label>
            ))}
          </div>
        </div>

        <Button onClick={handleGenerate} className="w-full" size="lg">
          Generate Cover Letter
        </Button>
      </div>

      {/* Generated Output */}
      {generated && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold">Your Cover Letter</h3>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={handleCopy}>
                {copied ? <Check className="h-4 w-4 mr-1" /> : <Copy className="h-4 w-4 mr-1" />}
                {copied ? "Copied!" : "Copy"}
              </Button>
              <Button variant="outline" size="sm" onClick={handleDownload}>
                <Download className="h-4 w-4 mr-1" />
                Download
              </Button>
            </div>
          </div>
          <div className="border border-border rounded-lg p-6 bg-white whitespace-pre-wrap text-sm leading-relaxed font-mono">
            {generated}
          </div>
        </div>
      )}
    </div>
  );
}
