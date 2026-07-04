"use client";

import { cn } from "@/lib/utils";
import { templates, type TemplateId } from "./templates";
import { Check } from "lucide-react";

interface TemplateSelectorProps {
  selected: TemplateId;
  onSelect: (id: TemplateId) => void;
}

function TemplateThumbnail({ template, isSelected }: { template: typeof templates[0]; isSelected: boolean }) {
  const { layout, bgColor, accentColor } = template.preview;

  return (
    <div
      className={cn(
        "relative w-full aspect-[3/4] rounded-md border-2 overflow-hidden transition-all",
        isSelected ? `${accentColor} ring-2 ring-offset-2 ring-primary` : "border-border hover:border-muted-foreground"
      )}
    >
      {/* Mini template preview */}
      <div className={cn("w-full h-full p-2", bgColor)}>
        {layout === "single" && (
          <div className="space-y-1.5">
            <div className="h-2 w-3/4 bg-gray-300 rounded" />
            <div className="h-1 w-full bg-gray-200 rounded" />
            <div className="mt-2 h-1 w-1/3 bg-blue-300 rounded" />
            <div className="space-y-0.5">
              <div className="h-1 w-full bg-gray-100 rounded" />
              <div className="h-1 w-5/6 bg-gray-100 rounded" />
              <div className="h-1 w-4/6 bg-gray-100 rounded" />
            </div>
            <div className="mt-2 h-1 w-1/3 bg-blue-300 rounded" />
            <div className="space-y-0.5">
              <div className="h-1 w-full bg-gray-100 rounded" />
              <div className="h-1 w-3/4 bg-gray-100 rounded" />
            </div>
          </div>
        )}
        {layout === "two-column" && (
          <div className="flex h-full gap-1">
            <div className="w-1/3 bg-indigo-900 rounded p-1 space-y-1">
              <div className="h-1.5 w-full bg-indigo-400 rounded" />
              <div className="h-0.5 w-full bg-indigo-700 rounded" />
              <div className="h-0.5 w-3/4 bg-indigo-700 rounded" />
              <div className="mt-1 h-0.5 w-full bg-indigo-700 rounded" />
            </div>
            <div className="flex-1 p-1 space-y-1">
              <div className="h-1 w-2/3 bg-violet-200 rounded" />
              <div className="h-0.5 w-full bg-gray-200 rounded" />
              <div className="h-0.5 w-5/6 bg-gray-200 rounded" />
              <div className="mt-1 h-1 w-1/2 bg-violet-200 rounded" />
              <div className="h-0.5 w-full bg-gray-200 rounded" />
            </div>
          </div>
        )}
        {layout === "centered" && (
          <div className="space-y-1.5 flex flex-col items-center">
            <div className="h-2 w-1/2 bg-gray-300 rounded" />
            <div className="h-0.5 w-3/4 bg-gray-200 rounded" />
            <div className="mt-2 h-0.5 w-full bg-gray-100 rounded" />
            <div className="h-0.5 w-5/6 bg-gray-100 rounded" />
            <div className="mt-2 h-0.5 w-1/4 bg-gray-300 rounded self-start" />
            <div className="h-0.5 w-full bg-gray-100 rounded" />
            <div className="h-0.5 w-4/6 bg-gray-100 rounded" />
          </div>
        )}
      </div>

      {/* Selected indicator */}
      {isSelected && (
        <div className="absolute top-1.5 right-1.5 w-5 h-5 rounded-full bg-primary flex items-center justify-center">
          <Check className="h-3 w-3 text-primary-foreground" />
        </div>
      )}
    </div>
  );
}

export function TemplateSelector({ selected, onSelect }: TemplateSelectorProps) {
  return (
    <div className="grid grid-cols-3 gap-4">
      {templates.map((template) => (
        <button
          key={template.id}
          type="button"
          onClick={() => onSelect(template.id)}
          className="text-left space-y-2 group"
          aria-label={`Select ${template.name} template`}
          aria-pressed={selected === template.id}
        >
          <TemplateThumbnail
            template={template}
            isSelected={selected === template.id}
          />
          <div>
            <p className={cn(
              "text-sm font-medium",
              selected === template.id ? "text-primary" : "text-foreground"
            )}>
              {template.name}
            </p>
            <p className="text-xs text-muted-foreground">
              {template.description}
            </p>
          </div>
        </button>
      ))}
    </div>
  );
}
