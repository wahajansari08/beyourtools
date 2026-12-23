"use client";
import { useState } from "react";
import Btn from "@/components/Btn";

function fmt(n: number, d = 2) {
  return n.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
}

const inputClass = "focus-ring w-full rounded-lg border px-3 py-2 text-sm";
const inputStyle = {
  borderColor: "var(--border-strong)",
  backgroundColor: "var(--bg-elevated)",
  color: "var(--text-primary)",
} as const;
const labelClass = "mb-1 block text-xs font-medium";
const labelStyle = { color: "var(--text-muted)" } as const;

type Compounding = "daily" | "monthly" | "quarterly" | "annually";
type Timing = "end" | "beginning";

const PERIODS_PER_YEAR: Record<Compounding, number> = {
  daily: 365,
  monthly: 12,
  quarterly: 4,
  annually: 1,
};
const COMPOUNDING_LABELS: Record<Compounding, string> = {
  daily: "Daily",
  monthly: "Monthly",
  quarterly: "Quarterly",
  annually: "Annually",
};

interface YearRow {
  year: number;
  contributions: number;
  interestThisYear: number;
  totalInterest: number;
  balance: number;
}

interface CompoundResult {
  futureValue: number;
  principal: number;
  monthlyTotal: number;
  totalContributions: number;
  interestEarned: number;
  interestShare: number;
  effectiveAnnualRate: number;
  yearly: YearRow[];
}

/**
 * Month-by-month simulation. The principal grows exactly as
 * P x (1 + r/n)^(n x t). Monthly contributions grow at the equivalent
 * monthly rate i = (1 + r/n)^(n/12) - 1 derived from the chosen
 * compounding frequency, added at the start or end of each month
 * according to the timing setting. This matches the closed-form
 * future value of a monthly annuity at rate i.
 */
function computeCompound(
  principal: number,
  monthly: number,
  annualRatePct: number,
  years: number,
  compounding: Compounding,
  timing: Timing
): CompoundResult {
  const r = annualRatePct / 100;
  const n = PERIODS_PER_YEAR[compounding];
  const i = Math.pow(1 + r / n, n / 12) - 1;

  let balance = principal;
  let totalContributions = principal;
  let totalInterest = 0;
  const yearly: YearRow[] = [];

  for (let year = 1; year <= years; year++) {
    let interestThisYear = 0;
    for (let month = 0; month < 12; month++) {
      if (timing === "beginning") {
        balance += monthly;
        totalContributions += monthly;
      }
      const growth = balance * i;
      balance += growth;
      totalInterest += growth;
      interestThisYear += growth;
      if (timing === "end") {
        balance += monthly;
        totalContributions += monthly;
      }
    }
    yearly.push({
      year,
      contributions: totalContributions,
      interestThisYear,
      totalInterest,
      balance,
    });
  }

  return {
    futureValue: balance,
    principal,
    monthlyTotal: monthly * 12 * years,
    totalContributions,
    interestEarned: totalInterest,
    interestShare: balance > 0 ? (totalInterest / balance) * 100 : 0,
    effectiveAnnualRate: (Math.pow(1 + r / n, n) - 1) * 100,
    yearly,
  };
}

export default function CompoundInterestClient() {
  const [principal, setPrincipal] = useState("10000");
  const [monthly, setMonthly] = useState("200");
  const [rate, setRate] = useState("7");
  const [years, setYears] = useState("20");
  const [compounding, setCompounding] = useState<Compounding>("monthly");
  const [timing, setTiming] = useState<Timing>("end");
  // Prefilled with the worked example from the page copy so the answer
  // is visible immediately; editing the inputs and pressing Calculate
  // replaces it.
  const [result, setResult] = useState<CompoundResult | null>(() =>
    computeCompound(10000, 200, 7, 20, "monthly", "end")
  );
  const [error, setError] = useState("");

  function calculate() {
    setError("");
    const p = parseFloat(principal) || 0;
    const c = parseFloat(monthly) || 0;
    const annualRate = parseFloat(rate);
    const yrs = parseFloat(years);
    if (p < 0 || c < 0) {
      setError("Principal and monthly contribution cannot be negative.");
      return;
    }
    if (p === 0 && c === 0) {
      setError("Enter a starting principal, a monthly contribution, or both.");
      return;
    }
    if (Number.isNaN(annualRate) || annualRate < 0 || annualRate > 50) {
      setError("Enter an annual interest rate between 0 and 50 percent.");
      return;
    }
    if (!yrs || yrs < 1 || yrs > 100 || !Number.isInteger(yrs)) {
      setError("Enter a whole number of years between 1 and 100.");
      return;
    }
    setResult(computeCompound(p, c, annualRate, yrs, compounding, timing));
  }

  function reset() {
    setPrincipal("");
    setMonthly("");
    setRate("");
    setYears("");
    setCompounding("monthly");
    setTiming("end");
    setResult(null);
    setError("");
  }

  const maxBalance = result
    ? Math.max(...result.yearly.map((row) => row.balance), 1)
    : 1;

  return (
    <div className="space-y-5">
      <div
        className="rounded-xl border p-5 space-y-4"
        style={{ borderColor: "var(--border)", backgroundColor: "var(--bg-surface)" }}
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="ci-principal" className={labelClass} style={labelStyle}>
              Starting Principal ($)
            </label>
            <input
              id="ci-principal"
              type="number"
              min="0"
              step="any"
              value={principal}
              onChange={(e) => setPrincipal(e.target.value)}
              placeholder="e.g. 10000"
              className={inputClass}
              style={inputStyle}
            />
          </div>
          <div>
            <label htmlFor="ci-monthly" className={labelClass} style={labelStyle}>
              Monthly Contribution ($, optional)
            </label>
            <input
              id="ci-monthly"
              type="number"
              min="0"
              step="any"
              value={monthly}
              onChange={(e) => setMonthly(e.target.value)}
              placeholder="e.g. 200"
              className={inputClass}
              style={inputStyle}
            />
          </div>
          <div>
            <label htmlFor="ci-rate" className={labelClass} style={labelStyle}>
              Annual Interest Rate (%)
            </label>
            <input
              id="ci-rate"
              type="number"
              min="0"
              max="50"
              step="any"
              value={rate}
              onChange={(e) => setRate(e.target.value)}
              placeholder="e.g. 7"
              className={inputClass}
              style={inputStyle}
            />
          </div>
          <div>
            <label htmlFor="ci-years" className={labelClass} style={labelStyle}>
              Time Period (years)
            </label>
            <input
              id="ci-years"
              type="number"
              min="1"
              max="100"
              step="1"
              value={years}
              onChange={(e) => setYears(e.target.value)}
              placeholder="e.g. 20"
              className={inputClass}
              style={inputStyle}
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <p className="mb-2 text-xs font-medium" style={labelStyle}>
              Compounding Frequency
            </p>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Compounding frequency">
              {(Object.keys(COMPOUNDING_LABELS) as Compounding[]).map((key) => (
                <Btn
                  key={key}
                  variant="toggle"
                  size="sm"
                  onClick={() => setCompounding(key)}
                  selected={compounding === key}
                >
                  {COMPOUNDING_LABELS[key]}
                </Btn>
              ))}
            </div>
          </div>
          <div>
            <p className="mb-2 text-xs font-medium" style={labelStyle}>
              Contribution Timing
            </p>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Contribution timing">
              <Btn
                variant="toggle"
                size="sm"
                onClick={() => setTiming("end")}
                selected={timing === "end"}
              >
                End of month
              </Btn>
              <Btn
                variant="toggle"
                size="sm"
                onClick={() => setTiming("beginning")}
                selected={timing === "beginning"}
              >
                Beginning of month
              </Btn>
            </div>
          </div>
        </div>
      </div>

      {error && (
        <p
          className="rounded-lg border px-4 py-2 text-sm"
          style={{
            borderColor: "var(--coral)",
            color: "var(--coral)",
            backgroundColor: "color-mix(in srgb,var(--coral) 8%,transparent)",
          }}
        >
          {error}
        </p>
      )}

      <div className="flex gap-3">
        <Btn variant="primary" size="lg" onClick={calculate}>
          Calculate
        </Btn>
        <Btn variant="secondary" onClick={reset}>
          Reset
        </Btn>
      </div>

      {result && (
        <div
          className="rounded-xl border p-5 space-y-4"
          style={{ borderColor: "var(--border)", backgroundColor: "var(--bg-surface)" }}
        >
          <h3 className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>
            Your Compound Growth
          </h3>
          <div className="grid gap-3 sm:grid-cols-3">
            {[
              { label: "Future Value", value: `$${fmt(result.futureValue)}`, primary: true },
              { label: "Total Contributions", value: `$${fmt(result.totalContributions)}` },
              { label: "Interest Earned", value: `$${fmt(result.interestEarned)}` },
            ].map(({ label, value, primary }) => (
              <div
                key={label}
                className="rounded-lg border p-4 text-center"
                style={{ borderColor: "var(--border)", backgroundColor: "var(--bg-elevated)" }}
              >
                <p
                  className="text-[10px] uppercase tracking-wide"
                  style={{ color: "var(--text-subtle)" }}
                >
                  {label}
                </p>
                <p
                  className="mt-1 font-display text-xl font-bold"
                  style={{ color: primary ? "var(--accent-text)" : "var(--text-primary)" }}
                >
                  {value}
                </p>
              </div>
            ))}
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <tbody>
                {[
                  ["Starting principal", `$${fmt(result.principal)}`],
                  ["Monthly contributions in total", `$${fmt(result.monthlyTotal)}`],
                  ["Interest earned", `$${fmt(result.interestEarned)}`],
                  ["Interest share of final balance", `${fmt(result.interestShare, 1)}%`],
                  [
                    "Effective annual rate",
                    `${fmt(result.effectiveAnnualRate, 3)}%`,
                  ],
                ].map(([label, value]) => (
                  <tr key={label} className="border-b" style={{ borderColor: "var(--border)" }}>
                    <td className="py-2" style={{ color: "var(--text-muted)" }}>
                      {label}
                    </td>
                    <td
                      className="py-2 text-right font-medium"
                      style={{ color: "var(--text-primary)" }}
                    >
                      {value}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Stacked bar chart: contributions vs interest, one bar per year */}
          <div>
            <h4
              className="mb-2 text-xs font-semibold uppercase tracking-wide"
              style={{ color: "var(--text-subtle)" }}
            >
              Balance Growth by Year
            </h4>
            <div
              className="flex h-36 items-end gap-px"
              role="img"
              aria-label={`Bar chart of balance growth over ${result.yearly.length} years, reaching $${fmt(result.futureValue, 0)}`}
            >
              {result.yearly.map((row) => (
                <div
                  key={row.year}
                  className="flex min-w-0 flex-1 flex-col justify-end"
                  style={{ height: "100%" }}
                  title={`Year ${row.year}: $${fmt(row.balance, 0)}`}
                >
                  <div
                    style={{
                      height: `${(row.totalInterest / maxBalance) * 100}%`,
                      backgroundColor: "var(--accent)",
                      minHeight: row.totalInterest > 0 ? 1 : 0,
                    }}
                  />
                  <div
                    style={{
                      height: `${(row.contributions / maxBalance) * 100}%`,
                      backgroundColor: "var(--border-strong)",
                      minHeight: 1,
                    }}
                  />
                </div>
              ))}
            </div>
            <div
              className="mt-2 flex flex-wrap gap-4 text-[11px]"
              style={{ color: "var(--text-muted)" }}
            >
              <span className="flex items-center gap-1.5">
                <span
                  className="inline-block h-2.5 w-2.5 rounded-sm"
                  style={{ backgroundColor: "var(--border-strong)" }}
                />
                Your contributions
              </span>
              <span className="flex items-center gap-1.5">
                <span
                  className="inline-block h-2.5 w-2.5 rounded-sm"
                  style={{ backgroundColor: "var(--accent)" }}
                />
                Interest earned
              </span>
            </div>
          </div>

          <div className="overflow-x-auto">
            <h4
              className="mb-2 text-xs font-semibold uppercase tracking-wide"
              style={{ color: "var(--text-subtle)" }}
            >
              Year-by-Year Breakdown
            </h4>
            <div className="max-h-96 overflow-y-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b text-left" style={{ borderColor: "var(--border)" }}>
                    <th className="py-2 font-medium" style={{ color: "var(--text-muted)" }}>
                      Year
                    </th>
                    <th
                      className="py-2 text-right font-medium"
                      style={{ color: "var(--text-muted)" }}
                    >
                      Contributions
                    </th>
                    <th
                      className="py-2 text-right font-medium"
                      style={{ color: "var(--text-muted)" }}
                    >
                      Interest This Year
                    </th>
                    <th
                      className="py-2 text-right font-medium"
                      style={{ color: "var(--text-muted)" }}
                    >
                      Total Interest
                    </th>
                    <th
                      className="py-2 text-right font-medium"
                      style={{ color: "var(--text-muted)" }}
                    >
                      Balance
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {result.yearly.map((row) => (
                    <tr key={row.year} className="border-b" style={{ borderColor: "var(--border)" }}>
                      <td className="py-1.5" style={{ color: "var(--text-muted)" }}>
                        {row.year}
                      </td>
                      <td className="py-1.5 text-right" style={{ color: "var(--text-primary)" }}>
                        ${fmt(row.contributions, 0)}
                      </td>
                      <td className="py-1.5 text-right" style={{ color: "var(--text-primary)" }}>
                        ${fmt(row.interestThisYear, 0)}
                      </td>
                      <td className="py-1.5 text-right" style={{ color: "var(--text-primary)" }}>
                        ${fmt(row.totalInterest, 0)}
                      </td>
                      <td
                        className="py-1.5 text-right font-medium"
                        style={{ color: "var(--text-primary)" }}
                      >
                        ${fmt(row.balance, 0)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <p className="text-xs leading-relaxed" style={{ color: "var(--text-subtle)" }}>
            This is a projection at a constant rate, not a guarantee. It does not
            include taxes, fees, or inflation, and real investment returns vary
            year to year.
          </p>
        </div>
      )}
    </div>
  );
}
