"use client";

import { useState, useMemo } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface SalaryBreakdown {
  ctc: number;
  basic: number;
  hra: number;
  specialAllowance: number;
  employerPF: number;
  employeePF: number;
  professionalTax: number;
  incomeTax: number;
  grossSalary: number;
  totalDeductions: number;
  netMonthly: number;
  netAnnual: number;
}

function calculateSalary(ctcAnnual: number, metroCity: boolean): SalaryBreakdown {
  const ctc = ctcAnnual;

  // Standard Indian salary structure
  const basic = ctc * 0.4; // 40% of CTC
  const hra = basic * (metroCity ? 0.5 : 0.4); // 50% metro, 40% non-metro
  const employerPF = Math.min(basic * 0.12, 21600 * 12); // 12% of basic, capped at 1800/month
  const specialAllowance = ctc - basic - hra - employerPF;

  // Employee deductions
  const employeePF = Math.min(basic * 0.12, 21600);
  const professionalTax = 2400; // ₹200/month standard

  // Simplified income tax (New regime 2024-25)
  const taxableIncome = ctc - employeePF - 75000; // Standard deduction 75000
  let incomeTax = 0;
  if (taxableIncome > 300000) {
    const slabs = [
      { limit: 300000, rate: 0 },
      { limit: 700000, rate: 0.05 },
      { limit: 1000000, rate: 0.10 },
      { limit: 1200000, rate: 0.15 },
      { limit: 1500000, rate: 0.20 },
      { limit: Infinity, rate: 0.30 },
    ];

    let remaining = taxableIncome;
    let prevLimit = 0;
    for (const slab of slabs) {
      const taxable = Math.min(remaining, slab.limit - prevLimit);
      if (taxable <= 0) break;
      incomeTax += taxable * slab.rate;
      remaining -= taxable;
      prevLimit = slab.limit;
    }

    // 4% cess
    incomeTax = incomeTax * 1.04;

    // Section 87A rebate (income up to 7L under new regime)
    if (taxableIncome <= 700000) {
      incomeTax = 0;
    }
  }

  const grossSalary = basic + hra + specialAllowance;
  const totalDeductions = employeePF + professionalTax + incomeTax;
  const netAnnual = grossSalary - totalDeductions;
  const netMonthly = netAnnual / 12;

  return {
    ctc,
    basic,
    hra,
    specialAllowance,
    employerPF,
    employeePF,
    professionalTax,
    incomeTax: Math.round(incomeTax),
    grossSalary,
    totalDeductions: Math.round(totalDeductions),
    netMonthly: Math.round(netMonthly),
    netAnnual: Math.round(netAnnual),
  };
}

function formatINR(amount: number): string {
  return `₹${Math.round(amount).toLocaleString("en-IN")}`;
}

export function SalaryCalculatorClient() {
  const [ctcInput, setCtcInput] = useState("");
  const [metroCity, setMetroCity] = useState(true);
  const [calculated, setCalculated] = useState(false);

  const ctcValue = parseFloat(ctcInput) || 0;

  const breakdown = useMemo(() => {
    if (ctcValue > 0) {
      return calculateSalary(ctcValue, metroCity);
    }
    return null;
  }, [ctcValue, metroCity]);

  const handleCalculate = () => {
    if (ctcValue > 0) {
      setCalculated(true);
    }
  };

  return (
    <div className="space-y-8">
      {/* Input Section */}
      <div className="max-w-md mx-auto space-y-4 border border-border rounded-lg p-6 bg-card">
        <div className="space-y-2">
          <Label className="text-base font-medium">Annual CTC (₹)</Label>
          <Input
            type="number"
            value={ctcInput}
            onChange={(e) => { setCtcInput(e.target.value); setCalculated(false); }}
            placeholder="e.g. 600000"
            className="text-lg"
          />
          <p className="text-xs text-muted-foreground">Enter your total CTC (Cost to Company) per year</p>
        </div>

        <div className="space-y-2">
          <Label className="text-sm">City Type</Label>
          <div className="flex gap-3">
            {[
              { value: true, label: "Metro", desc: "Delhi, Mumbai, Kolkata, Chennai" },
              { value: false, label: "Non-Metro", desc: "Other cities" },
            ].map((option) => (
              <label
                key={String(option.value)}
                className={cn(
                  "flex-1 p-3 rounded-lg border cursor-pointer transition-all text-center",
                  metroCity === option.value
                    ? "border-primary bg-primary/5 ring-1 ring-primary"
                    : "border-border hover:border-muted-foreground"
                )}
              >
                <input
                  type="radio"
                  name="cityType"
                  checked={metroCity === option.value}
                  onChange={() => { setMetroCity(option.value); setCalculated(false); }}
                  className="sr-only"
                />
                <span className="text-sm font-medium block">{option.label}</span>
                <span className="text-xs text-muted-foreground">{option.desc}</span>
              </label>
            ))}
          </div>
        </div>

        <Button onClick={handleCalculate} className="w-full" size="lg" disabled={ctcValue <= 0}>
          Calculate In-Hand Salary
        </Button>
      </div>

      {/* Results */}
      {calculated && breakdown && (
        <div className="space-y-6">
          {/* Summary Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="border border-border rounded-lg p-4 text-center bg-emerald-50">
              <p className="text-sm text-muted-foreground mb-1">Monthly In-Hand</p>
              <p className="text-2xl font-bold text-emerald-700">{formatINR(breakdown.netMonthly)}</p>
            </div>
            <div className="border border-border rounded-lg p-4 text-center bg-blue-50">
              <p className="text-sm text-muted-foreground mb-1">Annual In-Hand</p>
              <p className="text-2xl font-bold text-blue-700">{formatINR(breakdown.netAnnual)}</p>
            </div>
            <div className="border border-border rounded-lg p-4 text-center bg-orange-50">
              <p className="text-sm text-muted-foreground mb-1">Total Deductions</p>
              <p className="text-2xl font-bold text-orange-700">{formatINR(breakdown.totalDeductions)}</p>
            </div>
          </div>

          {/* Detailed Breakdown */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Earnings */}
            <div className="border border-border rounded-lg p-5">
              <h4 className="font-semibold text-sm text-green-700 uppercase tracking-wide mb-4">
                Earnings (Monthly)
              </h4>
              <div className="space-y-3">
                {[
                  { label: "Basic Salary", value: breakdown.basic / 12 },
                  { label: "HRA", value: breakdown.hra / 12 },
                  { label: "Special Allowance", value: breakdown.specialAllowance / 12 },
                ].map((item) => (
                  <div key={item.label} className="flex justify-between text-sm">
                    <span className="text-muted-foreground">{item.label}</span>
                    <span className="font-medium">{formatINR(item.value)}</span>
                  </div>
                ))}
                <div className="flex justify-between text-sm border-t border-border pt-2 font-semibold">
                  <span>Gross Salary</span>
                  <span>{formatINR(breakdown.grossSalary / 12)}</span>
                </div>
              </div>
            </div>

            {/* Deductions */}
            <div className="border border-border rounded-lg p-5">
              <h4 className="font-semibold text-sm text-red-700 uppercase tracking-wide mb-4">
                Deductions (Monthly)
              </h4>
              <div className="space-y-3">
                {[
                  { label: "Employee PF", value: breakdown.employeePF / 12 },
                  { label: "Professional Tax", value: breakdown.professionalTax / 12 },
                  { label: "Income Tax (est.)", value: breakdown.incomeTax / 12 },
                ].map((item) => (
                  <div key={item.label} className="flex justify-between text-sm">
                    <span className="text-muted-foreground">{item.label}</span>
                    <span className="font-medium text-red-600">-{formatINR(item.value)}</span>
                  </div>
                ))}
                <div className="flex justify-between text-sm border-t border-border pt-2 font-semibold">
                  <span>Total Deductions</span>
                  <span className="text-red-600">-{formatINR(breakdown.totalDeductions / 12)}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Annual Summary Table */}
          <div className="border border-border rounded-lg p-5">
            <h4 className="font-semibold text-sm uppercase tracking-wide mb-4">Annual Summary</h4>
            <div className="space-y-2">
              {[
                { label: "CTC (Cost to Company)", value: breakdown.ctc, bold: true },
                { label: "Basic Salary (40%)", value: breakdown.basic },
                { label: `HRA (${metroCity ? "50" : "40"}% of Basic)`, value: breakdown.hra },
                { label: "Special Allowance", value: breakdown.specialAllowance },
                { label: "Employer PF (12%)", value: breakdown.employerPF },
                { label: "---", value: 0 },
                { label: "Employee PF (12%)", value: -breakdown.employeePF },
                { label: "Professional Tax", value: -breakdown.professionalTax },
                { label: "Income Tax (New Regime)", value: -breakdown.incomeTax },
                { label: "---", value: 0 },
                { label: "Net Annual In-Hand", value: breakdown.netAnnual, bold: true, highlight: true },
              ].map((item, i) => {
                if (item.label === "---") {
                  return <div key={i} className="border-t border-border my-1" />;
                }
                return (
                  <div
                    key={i}
                    className={cn(
                      "flex justify-between text-sm py-1",
                      item.bold && "font-semibold",
                      item.highlight && "text-emerald-700 bg-emerald-50 px-2 rounded"
                    )}
                  >
                    <span>{item.label}</span>
                    <span>{item.value < 0 ? `-${formatINR(Math.abs(item.value))}` : formatINR(item.value)}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Disclaimer */}
          <p className="text-xs text-muted-foreground text-center">
            * This is an estimate based on standard salary structure. Actual figures may vary based on
            your company&apos;s compensation structure, investments (80C, 80D), and tax-saving declarations.
          </p>
        </div>
      )}
    </div>
  );
}
