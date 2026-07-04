"use client";

import { useState, useCallback } from "react";
import Papa from "papaparse";
import { FileText, Trash2, Plus, ArrowLeft } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

interface CSVImportProps {
  onSubmit: (names: string[]) => void;
  onBack: () => void;
}

export function CSVImport({ onSubmit, onBack }: CSVImportProps) {
  const [names, setNames] = useState<string[]>([]);
  const [manualName, setManualName] = useState("");
  const [csvColumns, setCsvColumns] = useState<string[]>([]);
  const [csvData, setCsvData] = useState<Record<string, string>[]>([]);
  const [selectedColumn, setSelectedColumn] = useState("");

  const handleFileUpload = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    Papa.parse<Record<string, string>>(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        if (results.data.length === 0) {
          alert("CSV file is empty");
          return;
        }
        const columns = Object.keys(results.data[0]);
        setCsvColumns(columns);
        setCsvData(results.data);

        // Auto-select the "name" column if it exists
        const nameCol = columns.find(
          (c) => c.toLowerCase().includes("name") || c.toLowerCase() === "student"
        );
        if (nameCol) {
          setSelectedColumn(nameCol);
          const extractedNames = results.data
            .map((row) => row[nameCol]?.trim())
            .filter(Boolean);
          setNames(extractedNames);
        }
      },
      error: () => {
        alert("Failed to parse CSV file. Please check the format.");
      },
    });
  }, []);

  const handleColumnSelect = (column: string) => {
    setSelectedColumn(column);
    const extractedNames = csvData
      .map((row) => row[column]?.trim())
      .filter(Boolean);
    setNames(extractedNames);
  };

  const addManualName = () => {
    const trimmed = manualName.trim();
    if (trimmed && !names.includes(trimmed)) {
      setNames([...names, trimmed]);
      setManualName("");
    }
  };

  const removeName = (index: number) => {
    setNames(names.filter((_, i) => i !== index));
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addManualName();
    }
  };

  return (
    <div className="space-y-8">
      {/* CSV Upload */}
      <section>
        <h3 className="text-lg font-semibold mb-4">3. Add Recipient Names</h3>

        <div className="border-2 border-dashed border-border rounded-lg p-6 text-center hover:border-primary/50 transition-colors">
          <label className="cursor-pointer">
            <FileText className="h-10 w-10 text-muted-foreground mx-auto mb-3" />
            <p className="text-sm font-medium mb-1">Upload CSV File</p>
            <p className="text-xs text-muted-foreground">
              CSV with a column containing names (e.g., Name, Student Name)
            </p>
            <input
              type="file"
              accept=".csv"
              onChange={handleFileUpload}
              className="sr-only"
            />
          </label>
        </div>

        {/* Column Mapping */}
        {csvColumns.length > 0 && (
          <div className="mt-4 p-4 border border-border rounded-lg bg-muted/30">
            <Label className="text-sm">Select the column with names:</Label>
            <div className="flex flex-wrap gap-2 mt-2">
              {csvColumns.map((col) => (
                <button
                  key={col}
                  type="button"
                  onClick={() => handleColumnSelect(col)}
                  className={`px-3 py-1.5 text-sm rounded-md border transition-colors ${
                    selectedColumn === col
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border hover:border-primary/50"
                  }`}
                >
                  {col}
                </button>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Manual Entry */}
      <section>
        <Label className="text-sm text-muted-foreground">Or add names manually:</Label>
        <div className="flex gap-2 mt-2">
          <Input
            value={manualName}
            onChange={(e) => setManualName(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type a name and press Enter"
            className="flex-1"
          />
          <Button type="button" variant="outline" onClick={addManualName}>
            <Plus className="h-4 w-4" />
          </Button>
        </div>
      </section>

      {/* Names Preview */}
      {names.length > 0 && (
        <section>
          <div className="flex items-center justify-between mb-3">
            <Label>Recipients ({names.length} names)</Label>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setNames([])}
              className="text-xs text-muted-foreground"
            >
              Clear all
            </Button>
          </div>
          <div className="max-h-60 overflow-y-auto border border-border rounded-lg divide-y divide-border">
            {names.slice(0, 50).map((name, index) => (
              <div
                key={index}
                className="flex items-center justify-between px-3 py-2 hover:bg-muted/50"
              >
                <span className="text-sm">
                  <span className="text-muted-foreground mr-2">{index + 1}.</span>
                  {name}
                </span>
                <button
                  type="button"
                  onClick={() => removeName(index)}
                  className="text-muted-foreground hover:text-destructive"
                  aria-label={`Remove ${name}`}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
            {names.length > 50 && (
              <div className="px-3 py-2 text-xs text-muted-foreground text-center">
                ...and {names.length - 50} more
              </div>
            )}
          </div>
        </section>
      )}

      {/* Actions */}
      <div className="flex justify-between pt-4">
        <Button variant="ghost" onClick={onBack}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Editor
        </Button>
        <Button
          onClick={() => onSubmit(names)}
          disabled={names.length === 0}
          size="lg"
        >
          Generate {names.length} Certificate{names.length !== 1 ? "s" : ""} →
        </Button>
      </div>
    </div>
  );
}
