"use client";
import { useState } from "react";
import Btn from "@/components/Btn";

function fmt(n: number) { return n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }

type PayPeriod = "weekly" | "biweekly" | "semimonthly" | "monthly";
const PAY_PERIODS: Record<PayPeriod, { label: string; perYear: number }> = {
  weekly:      { label: "Weekly",       perYear: 52 },
  biweekly:    { label: "Bi-Weekly",    perYear: 26 },
  semimonthly: { label: "Semi-Monthly", perYear: 24 },
  monthly:     { label: "Monthly",      perYear: 12 },
};

// 2027 federal income tax, single filer (IRS Rev. Proc. 2026-35).
// Taxable income is annual wages after pre-tax deductions, minus the
// 2027 standard deduction of $16,600, then taxed through the brackets
// below. For a standard Form W-4 this matches the IRS Publication 15-T
// (2027) percentage method: its $8,600 worksheet adjustment plus the
// $8,000 zero-rate band add up to the same $16,600.
const STANDARD_DEDUCTION_2027 = 16600;
const SOCIAL_SECURITY_WAGE_BASE_2027 = 192300; // SSA 2027 COLA fact sheet
const ADDITIONAL_MEDICARE_THRESHOLD = 200000; // employer withholding trigger, not inflation indexed

function federalTax(annualWages: number): number {
  const brackets = [
    { limit: 12800,  rate: 0.10 },
    { limit: 52025,  rate: 0.12 },
    { limit: 109125, rate: 0.22 },
    { limit: 208325, rate: 0.24 },
    { limit: 264550, rate: 0.32 },
    { limit: 661375, rate: 0.35 },
    { limit: Infinity, rate: 0.37 },
  ];
  const taxableIncome = Math.max(0, annualWages - STANDARD_DEDUCTION_2027);
  let tax = 0;
  let prev = 0;
  for (const { limit, rate } of brackets) {
    if (taxableIncome <= prev) break;
    tax += (Math.min(taxableIncome, limit) - prev) * rate;
    prev = limit;
  }
  return tax;
}

export default function PaycheckClient() {
  const [annualSalary, setAnnualSalary] = useState("");
  const [payPeriod, setPayPeriod] = useState<PayPeriod>("biweekly");
  const [stateTaxRate, setStateTaxRate] = useState("5");
  const [retirement401k, setRetirement401k] = useState("0");
  const [healthInsurance, setHealthInsurance] = useState("0");
  const [otherDeductions, setOtherDeductions] = useState("0");
  const [result, setResult] = useState<{
    grossPaycheck: number; federalTax: number; stateTax: number;
    socialSecurity: number; medicare: number; totalDeductions: number; netPay: number;
  } | null>(null);
  const [error, setError] = useState("");

  function calculate() {
    setError("");
    const annual = parseFloat(annualSalary);
    if (!annual || annual <= 0) { setError("Enter a valid annual salary."); return; }
    const stateRate = parseFloat(stateTaxRate) || 0;
    if (stateRate < 0 || stateRate > 20) { setError("State tax rate must be 0–20%."); return; }
    const pp = PAY_PERIODS[payPeriod];
    const grossPaycheck = annual / pp.perYear;

    // Pre-tax deductions (reduce taxable income)
    const retirementPerPaycheck = (parseFloat(retirement401k) || 0) / 100 * grossPaycheck;
    const healthPerPaycheck = parseFloat(healthInsurance) || 0;
    const otherPerPaycheck = parseFloat(otherDeductions) || 0;
    const preTaxDeductions = retirementPerPaycheck + healthPerPaycheck;
    const taxableAnnual = (grossPaycheck - preTaxDeductions) * pp.perYear;

    const fedTaxAnnual = federalTax(taxableAnnual);
    const fedPerPaycheck = fedTaxAnnual / pp.perYear;
    const statePerPaycheck = (taxableAnnual * stateRate / 100) / pp.perYear;
    // FICA wages: health premiums paid through a cafeteria plan lower
    // Social Security and Medicare wages, 401(k) contributions do not.
    const ficaAnnual = Math.max(0, (grossPaycheck - healthPerPaycheck) * pp.perYear);
    // Annual totals spread evenly over the year. In practice Social
    // Security withholding stops once wages pass the wage base, and the
    // extra 0.9% Medicare withholding starts only after wages pass
    // $200,000, so individual late-year paychecks differ from this average.
    const ssPerPaycheck = Math.min(ficaAnnual, SOCIAL_SECURITY_WAGE_BASE_2027) * 0.062 / pp.perYear;
    const medicarePerPaycheck = (ficaAnnual * 0.0145
      + Math.max(0, ficaAnnual - ADDITIONAL_MEDICARE_THRESHOLD) * 0.009) / pp.perYear;

    const totalDeductions = fedPerPaycheck + statePerPaycheck + ssPerPaycheck + medicarePerPaycheck + preTaxDeductions + otherPerPaycheck;
    const netPay = grossPaycheck - totalDeductions;

    setResult({
      grossPaycheck,
      federalTax: fedPerPaycheck,
      stateTax: statePerPaycheck,
      socialSecurity: ssPerPaycheck,
      medicare: medicarePerPaycheck,
      totalDeductions,
      netPay,
    });
  }

  function reset() {
    setAnnualSalary(""); setStateTaxRate("5"); setRetirement401k("0");
    setHealthInsurance("0"); setOtherDeductions("0"); setResult(null); setError("");
  }

  return (
    <div className="space-y-5">
      <div className="rounded-xl border p-5 space-y-4" style={{ borderColor: "var(--border)", backgroundColor: "var(--bg-surface)" }}>
        <div>
          <label htmlFor="pc-annual" className="mb-1 block text-xs font-medium" style={{ color: "var(--text-muted)" }}>Annual Salary ($)</label>
          <input id="pc-annual" type="number" min="0" step="any" value={annualSalary} onChange={(e) => setAnnualSalary(e.target.value)} placeholder="e.g. 75000"
            className="focus-ring w-full rounded-lg border px-3 py-2 text-sm"
            style={{ borderColor: "var(--border-strong)", backgroundColor: "var(--bg-elevated)", color: "var(--text-primary)" }} />
        </div>
        <div>
          <p className="mb-2 text-xs font-medium" style={{ color: "var(--text-muted)" }}>Pay Period</p>
          <div className="flex flex-wrap gap-2" role="group">
            {(Object.entries(PAY_PERIODS) as [PayPeriod, { label: string; perYear: number }][]).map(([key, { label }]) => (
              <Btn variant="toggle" size="sm" key={key} onClick={() => { setPayPeriod(key); setResult(null); }} selected={payPeriod === key}>{label}</Btn>
            ))}
          </div>
        </div>
        <div>
          <label htmlFor="pc-state" className="mb-1 block text-xs font-medium" style={{ color: "var(--text-muted)" }}>
            State Income Tax Rate (% - enter 0 for no state tax)
          </label>
          <input id="pc-state" type="number" min="0" max="20" step="0.1" value={stateTaxRate} onChange={(e) => setStateTaxRate(e.target.value)}
            className="focus-ring w-full rounded-lg border px-3 py-2 text-sm"
            style={{ borderColor: "var(--border-strong)", backgroundColor: "var(--bg-elevated)", color: "var(--text-primary)" }} />
          <p className="mt-1 text-[11px]" style={{ color: "var(--text-subtle)" }}>US average ≈ 5%. No state tax: AK, FL, NV, NH, SD, TN, TX, WA, WY.</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label htmlFor="pc-401k" className="mb-1 block text-xs font-medium" style={{ color: "var(--text-muted)" }}>401(k) Contribution (%)</label>
            <input id="pc-401k" type="number" min="0" max="100" step="0.5" value={retirement401k} onChange={(e) => setRetirement401k(e.target.value)} placeholder="e.g. 6"
              className="focus-ring w-full rounded-lg border px-3 py-2 text-sm"
              style={{ borderColor: "var(--border-strong)", backgroundColor: "var(--bg-elevated)", color: "var(--text-primary)" }} />
          </div>
          <div>
            <label htmlFor="pc-health" className="mb-1 block text-xs font-medium" style={{ color: "var(--text-muted)" }}>Health Insurance ($/paycheck)</label>
            <input id="pc-health" type="number" min="0" step="any" value={healthInsurance} onChange={(e) => setHealthInsurance(e.target.value)} placeholder="e.g. 150"
              className="focus-ring w-full rounded-lg border px-3 py-2 text-sm"
              style={{ borderColor: "var(--border-strong)", backgroundColor: "var(--bg-elevated)", color: "var(--text-primary)" }} />
          </div>
          <div>
            <label htmlFor="pc-other" className="mb-1 block text-xs font-medium" style={{ color: "var(--text-muted)" }}>Other Deductions ($/paycheck)</label>
            <input id="pc-other" type="number" min="0" step="any" value={otherDeductions} onChange={(e) => setOtherDeductions(e.target.value)} placeholder="e.g. 50"
              className="focus-ring w-full rounded-lg border px-3 py-2 text-sm"
              style={{ borderColor: "var(--border-strong)", backgroundColor: "var(--bg-elevated)", color: "var(--text-primary)" }} />
          </div>
        </div>
      </div>

      {error && <p className="rounded-lg border px-4 py-2 text-sm" style={{ borderColor: "var(--coral)", color: "var(--coral)", backgroundColor: "color-mix(in srgb,var(--coral) 8%,transparent)" }}>{error}</p>}

      <div className="flex gap-3">
        <Btn variant="primary" size="lg" onClick={calculate}>
          Calculate
        </Btn>
        <Btn variant="secondary" onClick={reset}>
          Reset
        </Btn>
      </div>

      {result && (
        <div className="rounded-xl border p-5 space-y-4" style={{ borderColor: "var(--border)", backgroundColor: "var(--bg-surface)" }}>
          <h3 className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>Paycheck Breakdown - {PAY_PERIODS[payPeriod].label}</h3>
          <div className="space-y-2">
            {[
              { label: "Gross Pay", value: result.grossPaycheck, type: "positive" as const },
              { label: "Federal Income Tax", value: -result.federalTax, type: "deduct" as const },
              { label: "State Income Tax", value: -result.stateTax, type: "deduct" as const },
              { label: "Social Security (6.2%)", value: -result.socialSecurity, type: "deduct" as const },
              { label: "Medicare (1.45%, plus 0.9% over $200,000)", value: -result.medicare, type: "deduct" as const },
            ].map(({ label, value, type }) => (
              <div key={label} className="flex items-center justify-between py-1.5 border-b"
                style={{ borderColor: "var(--border)" }}>
                <span className="text-xs" style={{ color: "var(--text-muted)" }}>{label}</span>
                <span className="text-xs font-medium font-mono" style={{ color: type === "positive" ? "var(--text-primary)" : "var(--coral)" }}>
                  {value < 0 ? "-" : ""}${fmt(Math.abs(value))}
                </span>
              </div>
            ))}
          </div>
          <div className="rounded-lg border p-4" style={{ borderColor: "color-mix(in srgb,var(--accent-text) 30%,transparent)", backgroundColor: "color-mix(in srgb,var(--accent-text) 8%,transparent)" }}>
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>Estimated Take-Home Pay</span>
              <span className="font-display text-2xl font-bold" style={{ color: "var(--accent-text)" }}>${fmt(result.netPay)}</span>
            </div>
          </div>
          <p className="text-[11px]" style={{ color: "var(--text-subtle)" }}>
            ⚠ Estimate only - uses 2027 US federal brackets and the $16,600 standard deduction for single filers, the 2027 Social Security wage base of $192,300, and your entered state rate. Social Security and extra Medicare amounts are yearly averages spread over each paycheck. Actual withholding depends on filing status, W-4 elections, and deductions. Consult a tax professional for exact figures.
          </p>
        </div>
      )}
    </div>
  );
}
