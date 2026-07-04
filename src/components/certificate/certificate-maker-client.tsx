"use client";

import { useState } from "react";
import { CertificateEditor } from "./certificate-editor";
import { CSVImport } from "./csv-import";
import { CertificateDownload } from "./certificate-download";
import type { BulkCertificateConfig } from "@/lib/certificate/types";

type Step = "editor" | "names" | "download";

export function CertificateMakerClient() {
  const [step, setStep] = useState<Step>("editor");
  const [config, setConfig] = useState<BulkCertificateConfig | null>(null);

  const handleEditorNext = (editorConfig: BulkCertificateConfig) => {
    setConfig(editorConfig);
    setStep("names");
  };

  const handleNamesSubmit = (names: string[]) => {
    if (config) {
      setConfig({ ...config, names });
      setStep("download");
    }
  };

  const handleReset = () => {
    setConfig(null);
    setStep("editor");
  };

  return (
    <div>
      {/* Progress Steps */}
      <div className="flex items-center justify-center gap-2 mb-8">
        {["Design", "Names", "Download"].map((label, index) => {
          const stepMap: Step[] = ["editor", "names", "download"];
          const currentIndex = stepMap.indexOf(step);
          const isActive = index === currentIndex;
          const isCompleted = index < currentIndex;

          return (
            <div key={label} className="flex items-center">
              {index > 0 && (
                <div className={`w-8 h-0.5 mx-1 ${isCompleted ? "bg-primary" : "bg-border"}`} />
              )}
              <div className="flex items-center gap-1.5">
                <div
                  className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium ${
                    isActive
                      ? "bg-primary text-primary-foreground"
                      : isCompleted
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  {index + 1}
                </div>
                <span className={`text-sm ${isActive ? "font-medium" : "text-muted-foreground"}`}>
                  {label}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Step Content */}
      {step === "editor" && <CertificateEditor onNext={handleEditorNext} />}
      {step === "names" && config && (
        <CSVImport
          onSubmit={handleNamesSubmit}
          onBack={() => setStep("editor")}
        />
      )}
      {step === "download" && config && (
        <CertificateDownload
          config={config}
          onBack={() => setStep("names")}
          onReset={handleReset}
        />
      )}
    </div>
  );
}
