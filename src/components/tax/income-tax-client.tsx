"use client";

import { useState, useMemo } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface TaxResult {
  taxableIncome: number;
  tax: number;
  cess: number;
  totalTax: number;
  effectiveRate: number;
  slabBreakdown: { slab: string; taxable: number; tax: number }[];
}

function calculateOldRegime(income: number, deductions80C: number, deductions80D: number, hraExemption: number): TaxResult {
  const standardDeduction = 50000;
  const totalDeductions = standardDeduction + Math.min(deductions80C, 150000) + Math.min(deductions80D, 75000) + hraExemption;
  const taxableIncome = Math.max(income - totalDeductions, 0);

  const slabs = [
    { min: 0, max: 250000, rate: 0, label: "Up to ₹2.5L" },
    { min: 250000, max: 500000, rate: 0.05, label: "₹2.5L - ₹5L" },
    { min: 500000, max: 1000000, rate: 0.20, label: "₹5L - ₹10L" },
    { min: 1000000, max: Infinity, rate: 0.30, label: "Above ₹10L" },
  ];

  let tax = 0;
  const slabBreakdown: { slab: string; taxable: number; tax: number }[] = [];

  for (const slab of slabs) {
    const taxable = Math.max(0, Math.min(taxableIncome, slab.max) - slab.min);
    const slabTax = taxable * slab.rate;
    tax += slabTax;
    if (taxable > 0) {
      slabBreakdown.push({ slab: slab.label, taxable, tax: slabTax });
    }
  }

  // Rebate 87A: taxable income up to 5L, rebate up to 12500
  if (taxableIncome <= 500000) {
    tax = 0;
  }

  const cess = tax * 0.04;
  const totalTax = tax + cess;
  const effectiveRate = income > 0 ? (totalTax / income) * 100 : 0;

  return { taxableIncome, tax, cess, totalTax: Math.round(totalTax), effectiveRate, slabBreakdown };
}

function calculateNewRegime(income: number): TaxResult {
  const standardDeduction = 75000;
  const taxableIncome = Math.max(income - standardDeduction, 0);

  const slabs = [
    { min: 0, max: 300000, rate: 0, label: "Up to ₹3L" },
    { min: 300000, max: 700000, rate: 0.05, label: "₹3L - ₹7L" },
    { min: 700000, max: 1000000, rate: 0.10, label: "₹7L - ₹10L" },
    { min: 1000000, max: 1200000, rate: 0.15, label: "₹10L - ₹12L" },
    { min: 1200000, max: 1500000, rate: 0.20, label: "₹12L - ₹15L" },
    { min: 1500000, max: Infinity, rate: 0.30, label: "Above ₹15L" },
  ];

  let tax = 0;
  const slabBreakdown: { slab: string; taxable: number; tax: number }[] = [];

  for (const slab of slabs) {
    const taxable = Math.max(0, Math.min(taxableIncome, slab.max) - slab.min);
    const slabTax = taxable * slab.rate;
    tax += slabTax;
    if (taxable > 0) {
      slabBreakdown.push({ slab: slab.label, taxable, tax: slabTax });
    }
  }

  // Rebate 87A: taxable income up to 7L
  if (taxableIncome <= 700000) {
    tax = 0;
  }

  const cess = tax * 0.04;
  const totalTax = tax + cess;
  const effectiveRate = income > 0 ? (totalTax / income) * 100 : 0;

  return { taxableIncome, tax, cess, totalTax: Math.round(totalTax), effectiveRate, slabBreakdown };
}

function formatINR(amount: number): string {
  return `₹${Math.round(amount).toLocaleString("en-IN")}`;
}

export function IncomeTaxClient() {
  const [income, setIncome] = useState("");
  const [deductions80C, setDeductions80C] = useState("");
  const [deductions80D, setDeductions80D] = useState("");
  const [hraExemption, setHraExemption] = useState("");
  const [calculated, setCalculated] = useState(false);

  const incomeValue = parseFloat(income) || 0;

  const oldResult = useMemo(
    () => calculateOldRegime(incomeValue, parseFloat(deductions80C) || 0, parseFloat(deductions80D) || 0, parseFloat(hraExemption) || 0),
    [incomeValue, deductions80C, deductions80D, hraExemption]
  );

  const newResult = useMemo(
    () => calculateNewRegime(incomeValue),
    [incomeValue]
  );

  const betterRegime = oldResult.totalTax <= newResult.totalTax ? "old" : "new";
  const savings = Math.abs(oldResult.totalTax - newResult.totalTax);

  return (
    <div className="space-y-8">
      {/* Input */}
      <div className="border border-border rounded-lg p-6 bg-card space-y-4">
        <div className="space-y-2">
          <Label className="text-base font-medium">Annual Gross Income (₹)</Label>
          <Input
            type="number"
            value={income}
            onChange={(e) => { setIncome(e.target.value); setCalculated(false); }}
            placeholder="e.g. 1200000"
            className="text-lg"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="space-y-2">
            <Label className="text-sm">80C Deductions (₹)</Label>
            <Input
              type="number"
              value={deductions80C}
              onChange={(e) => { setDeductions80C(e.target.value); setCalculated(false); }}
              placeholder="PPF, ELSS, LIC etc. (max 1.5L)"
            />
          </div>
          <div className="space-y-2">
            <Label className="text-sm">80D - Health Insurance (₹)</Label>
            <Input
              type="number"
              value={deductions80D}
              onChange={(e) => { setDeductions80D(e.target.value); setCalculated(false); }}
              placeholder="Self + family premium"
            />
          </div>
          <div className="space-y-2">
            <Label className="text-sm">HRA Exemption (₹)</Label>
            <Input
              type="number"
              value={hraExemption}
              onChange={(e) => { setHraExemption(e.target.value); setCalculated(false); }}
              placeholder="HRA tax benefit"
            />
          </div>
        </div>

        <p className="text-xs text-muted-foreground">
          * 80C/80D/HRA apply only to Old Regime. New Regime only allows ₹75,000 standard deduction.
        </p>

        <Button onClick={() => setCalculated(true)} className="w-full" size="lg" disabled={incomeValue <= 0}>
          Compare Tax Regimes
        </Button>
      </div>

      {/* Results */}
      {calculated && incomeValue > 0 && (
        <div className="space-y-6">
          {/* Recommendation */}
          <div className={cn(
            "border rounded-lg p-4 text-center",
            betterRegime === "new" ? "border-emerald-300 bg-emerald-50" : "border-blue-300 bg-blue-50"
          )}>
            <p className="text-sm font-medium mb-1">
              {betterRegime === "new" ? "New Regime" : "Old Regime"} saves you more!
            </p>
            <p className="text-2xl font-bold text-emerald-700">
              Save {formatINR(savings)}
            </p>
          </div>

          {/* Side by Side Comparison */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Old Regime */}
            <div className={cn(
              "border rounded-lg p-5",
              betterRegime === "old" ? "border-blue-300 ring-2 ring-blue-200" : "border-border"
            )}>
              <div className="flex items-center justify-between mb-4">
                <h4 className="font-semibold">Old Regime</h4>
                {betterRegime === "old" && (
                  <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full">Better</span>
                )}
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Taxable Income</span>
                  <span>{formatINR(oldResult.taxableIncome)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Tax</span>
                  <span>{formatINR(oldResult.tax)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Cess (4%)</span>
                  <span>{formatINR(oldResult.cess)}</span>
                </div>
                <div className="flex justify-between text-sm font-bold border-t border-border pt-2 mt-2">
                  <span>Total Tax</span>
                  <span className="text-red-600">{formatINR(oldResult.totalTax)}</span>
                </div>
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>Effective Rate</span>
                  <span>{oldResult.effectiveRate.toFixed(1)}%</span>
                </div>
              </div>
            </div>

            {/* New Regime */}
            <div className={cn(
              "border rounded-lg p-5",
              betterRegime === "new" ? "border-emerald-300 ring-2 ring-emerald-200" : "border-border"
            )}>
              <div className="flex items-center justify-between mb-4">
                <h4 className="font-semibold">New Regime (2024-25)</h4>
                {betterRegime === "new" && (
                  <span className="text-xs bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full">Better</span>
                )}
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Taxable Income</span>
                  <span>{formatINR(newResult.taxableIncome)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Tax</span>
                  <span>{formatINR(newResult.tax)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Cess (4%)</span>
                  <span>{formatINR(newResult.cess)}</span>
                </div>
                <div className="flex justify-between text-sm font-bold border-t border-border pt-2 mt-2">
                  <span>Total Tax</span>
                  <span className="text-red-600">{formatINR(newResult.totalTax)}</span>
                </div>
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>Effective Rate</span>
                  <span>{newResult.effectiveRate.toFixed(1)}%</span>
                </div>
              </div>
            </div>
          </div>

          {/* Slab Breakdown */}
          <div className="border border-border rounded-lg p-5">
            <h4 className="font-semibold text-sm mb-4">New Regime Slab Breakdown</h4>
            <div className="space-y-2">
              {newResult.slabBreakdown.map((slab, i) => (
                <div key={i} className="flex justify-between text-sm">
                  <span className="text-muted-foreground">{slab.slab}</span>
                  <div className="text-right">
                    <span className="text-muted-foreground mr-4">{formatINR(slab.taxable)}</span>
                    <span className="font-medium w-20 inline-block">{formatINR(slab.tax)}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <p className="text-xs text-muted-foreground text-center">
            * Based on FY 2024-25 tax slabs. Consult a CA for exact tax planning.
            Surcharge not included for incomes above ₹50L.
          </p>
        </div>
      )}
    </div>
  );
}
