"use client";

import { useState } from "react";
import { Upload, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  certificateTemplates,
  type CertificateTemplateId,
  type BulkCertificateConfig,
} from "@/lib/certificate/types";

interface CertificateEditorProps {
  onNext: (config: BulkCertificateConfig) => void;
}

export function CertificateEditor({ onNext }: CertificateEditorProps) {
  const [templateId, setTemplateId] = useState<CertificateTemplateId>("achievement");
  const [customBackground, setCustomBackground] = useState<string | null>(null);
  const [title, setTitle] = useState("Certificate of Achievement");
  const [description, setDescription] = useState(
    "This is to certify that {{name}} has demonstrated outstanding performance and dedication."
  );
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
  const [signatory, setSignatory] = useState("");
  const [signatoryTitle, setSignatoryTitle] = useState("");
  const [organization, setOrganization] = useState("");

  const handleTemplateSelect = (id: CertificateTemplateId) => {
    setTemplateId(id);
    const template = certificateTemplates.find((t) => t.id === id);
    if (template) {
      setTitle(template.titleText);
    }
    setCustomBackground(null);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type and size
    if (!file.type.startsWith("image/")) {
      alert("Please upload an image file (PNG, JPG)");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      alert("File size must be under 5MB");
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      setCustomBackground(event.target?.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleNext = () => {
    if (!description.includes("{{name}}")) {
      alert("Description must include {{name}} as a placeholder for the recipient's name.");
      return;
    }

    onNext({
      templateId,
      customBackground,
      title,
      description,
      date,
      signatory,
      signatoryTitle,
      organization,
      names: [], // Will be filled in the next step
    });
  };

  return (
    <div className="space-y-8">
      {/* Template Selection */}
      <section>
        <h3 className="text-lg font-semibold mb-4">1. Choose a Template</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {certificateTemplates.map((template) => (
            <button
              key={template.id}
              type="button"
              onClick={() => handleTemplateSelect(template.id)}
              className={cn(
                "p-3 rounded-lg border text-left transition-all",
                templateId === template.id && !customBackground
                  ? "border-primary ring-2 ring-primary/20 bg-primary/5"
                  : "border-border hover:border-muted-foreground"
              )}
            >
              {/* Mini preview */}
              <div
                className="w-full aspect-[4/3] rounded border mb-2 flex items-center justify-center"
                style={{ borderColor: template.borderColor, borderWidth: 2 }}
              >
                <div
                  className="w-3 h-0.5 rounded"
                  style={{ backgroundColor: template.accentColor }}
                />
              </div>
              <p className="text-xs font-medium truncate">{template.name}</p>
            </button>
          ))}
        </div>

        {/* Custom Upload */}
        <div className="mt-4">
          <Label className="text-sm text-muted-foreground">Or upload custom background:</Label>
          <div className="mt-2 flex items-center gap-3">
            <label className="flex items-center gap-2 px-4 py-2 rounded-md border border-dashed border-border cursor-pointer hover:border-primary hover:bg-primary/5 transition-colors">
              <Upload className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">Upload Image</span>
              <input
                type="file"
                accept="image/png,image/jpeg,image/jpg"
                onChange={handleFileUpload}
                className="sr-only"
              />
            </label>
            {customBackground && (
              <div className="flex items-center gap-2">
                <span className="text-xs text-muted-foreground">Custom background loaded</span>
                <button
                  type="button"
                  onClick={() => setCustomBackground(null)}
                  className="text-muted-foreground hover:text-destructive"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Certificate Details */}
      <section>
        <h3 className="text-lg font-semibold mb-4">2. Certificate Details</h3>
        <div className="space-y-4">
          <div className="space-y-2">
            <Label>Certificate Title</Label>
            <Input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Certificate of Achievement"
            />
          </div>

          <div className="space-y-2">
            <Label>Description (use {"{{name}}"} for recipient name)</Label>
            <Textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="This is to certify that {{name}} has..."
              rows={3}
            />
            <p className="text-xs text-muted-foreground">
              {"{{name}}"} will be replaced with each recipient&apos;s name.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Date</Label>
              <Input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label>Organization / Institution</Label>
              <Input
                value={organization}
                onChange={(e) => setOrganization(e.target.value)}
                placeholder="Your school/company name"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Signatory Name</Label>
              <Input
                value={signatory}
                onChange={(e) => setSignatory(e.target.value)}
                placeholder="Dr. Sharma"
              />
            </div>
            <div className="space-y-2">
              <Label>Signatory Title</Label>
              <Input
                value={signatoryTitle}
                onChange={(e) => setSignatoryTitle(e.target.value)}
                placeholder="Principal / Director"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Next */}
      <div className="flex justify-end pt-4">
        <Button onClick={handleNext} size="lg">
          Next: Add Names →
        </Button>
      </div>
    </div>
  );
}
