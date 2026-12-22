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

interface MortgageResult {
  loanAmount: number;
  monthlyPI: number;
  monthlyTax: number;
  monthlyInsurance: number;
  monthlyPMI: number;
  monthlyHOA: number;
  monthlyTotal: number;
  totalInterest: number;
  totalCost: number;
  payoffMonths: number;
  interestSaved: number;
  yearly: { year: number; principal: number; interest: number; balance: number }[];
}

export default function MortgageClient() {
  const [homePrice, setHomePrice] = useState("");
  const [downPayment, setDownPayment] = useState("");
  const [downIsPercent, setDownIsPercent] = useState(true);
  const [rate, setRate] = useState("");
  const [termYears, setTermYears] = useState("30");
  const [taxRate, setTaxRate] = useState("");
  const [insurance, setInsurance] = useState("");
  const [pmiRate, setPmiRate] = useState("");
  const [hoa, setHoa] = useState("");
  const [extra, setExtra] = useState("");
  const [result, setResult] = useState<MortgageResult | null>(null);
  const [error, setError] = useState("");

  function calculate() {
    setError("");
    const price = parseFloat(homePrice);
    const downRaw = parseFloat(downPayment) || 0;
    const annualRate = parseFloat(rate);
    const years = parseFloat(termYears);
    if (!price || price <= 0) { setError("Enter a valid home price."); return; }
    if (Number.isNaN(annualRate) || annualRate < 0 || annualRate > 30) { setError("Enter an interest rate between 0 and 30 percent."); return; }
    if (!years || years <= 0 || years > 50) { setError("Enter a loan term between 1 and 50 years."); return; }

    const down = downIsPercent ? (price * downRaw) / 100 : downRaw;
    if (down < 0 || down >= price) { setError("Down payment must be less than the home price."); return; }
    const loan = price - down;
    const r = annualRate / 100 / 12;
    const n = Math.round(years * 12);
    const monthlyPI = r === 0 ? loan / n : (loan * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);

    const monthlyTax = (price * ((parseFloat(taxRate) || 0) / 100)) / 12;
    const monthlyInsurance = (parseFloat(insurance) || 0) / 12;
    const monthlyPMI = (loan * ((parseFloat(pmiRate) || 0) / 100)) / 12;
    const monthlyHOA = parseFloat(hoa) || 0;
    const extraMonthly = Math.max(0, parseFloat(extra) || 0);

    // Amortize month by month (with extra principal), aggregate by year.
    let balance = loan;
    let totalInterest = 0;
    let months = 0;
    const yearly: MortgageResult["yearly"] = [];
    let yearPrincipal = 0;
    let yearInterest = 0;
    while (balance > 0.005 && months < n + 1200) {
      const interest = balance * r;
      let principal = monthlyPI - interest + extraMonthly;
      if (principal > balance) principal = balance;
      balance -= principal;
      totalInterest += interest;
      yearPrincipal += principal;
      yearInterest += interest;
      months++;
      if (months % 12 === 0 || balance <= 0.005) {
        yearly.push({
          year: Math.ceil(months / 12),
          principal: yearPrincipal,
          interest: yearInterest,
          balance: Math.max(0, balance),
        });
        yearPrincipal = 0;
        yearInterest = 0;
      }
    }

    // Interest without extra payments, for the savings figure.
    const baseTotalInterest = monthlyPI * n - loan;

    setResult({
      loanAmount: loan,
      monthlyPI,
      monthlyTax,
      monthlyInsurance,
      monthlyPMI,
      monthlyHOA,
      monthlyTotal: monthlyPI + monthlyTax + monthlyInsurance + monthlyPMI + monthlyHOA,
      totalInterest,
      totalCost: loan + totalInterest,
      payoffMonths: months,
      interestSaved: Math.max(0, baseTotalInterest - totalInterest),
      yearly,
    });
  }

  function reset() {
    setHomePrice(""); setDownPayment(""); setRate(""); setTermYears("30");
    setTaxRate(""); setInsurance(""); setPmiRate(""); setHoa(""); setExtra("");
    setResult(null); setError("");
  }

  const payoffLabel = result
    ? `${Math.floor(result.payoffMonths / 12)} years ${result.payoffMonths % 12} months`
    : "";

  return (
    <div className="space-y-5">
      <div className="rounded-xl border p-5 space-y-4"
        style={{ borderColor: "var(--border)", backgroundColor: "var(--bg-surface)" }}>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="mg-price" className={labelClass} style={labelStyle}>Home Price ($)</label>
            <input id="mg-price" type="number" min="0" step="any" value={homePrice}
              onChange={(e) => setHomePrice(e.target.value)} placeholder="e.g. 400000"
              className={inputClass} style={inputStyle} />
          </div>
          <div>
            <label htmlFor="mg-down" className={labelClass} style={labelStyle}>
              Down Payment ({downIsPercent ? "%" : "$"})
            </label>
            <div className="flex gap-2">
              <input id="mg-down" type="number" min="0" step="any" value={downPayment}
                onChange={(e) => setDownPayment(e.target.value)}
                placeholder={downIsPercent ? "e.g. 20" : "e.g. 80000"}
                className={inputClass} style={inputStyle} />
              <Btn variant="toggle" size="sm" onClick={() => setDownIsPercent(true)} selected={downIsPercent}>%</Btn>
              <Btn variant="toggle" size="sm" onClick={() => setDownIsPercent(false)} selected={!downIsPercent}>$</Btn>
            </div>
          </div>
          <div>
            <label htmlFor="mg-rate" className={labelClass} style={labelStyle}>Interest Rate (% per year)</label>
            <input id="mg-rate" type="number" min="0" step="any" value={rate}
              onChange={(e) => setRate(e.target.value)} placeholder="e.g. 6.5"
              className={inputClass} style={inputStyle} />
          </div>
          <div>
            <label htmlFor="mg-term" className={labelClass} style={labelStyle}>Loan Term (years)</label>
            <div className="flex gap-2">
              <input id="mg-term" type="number" min="1" max="50" step="1" value={termYears}
                onChange={(e) => setTermYears(e.target.value)} placeholder="30"
                className={inputClass} style={inputStyle} />
              {[15, 20, 30].map((y) => (
                <Btn key={y} variant="toggle" size="sm" onClick={() => setTermYears(String(y))}
                  selected={termYears === String(y)}>{y} yr</Btn>
              ))}
            </div>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="mg-tax" className={labelClass} style={labelStyle}>Property Tax (% of price / year, optional)</label>
            <input id="mg-tax" type="number" min="0" step="any" value={taxRate}
              onChange={(e) => setTaxRate(e.target.value)} placeholder="e.g. 1.1"
              className={inputClass} style={inputStyle} />
          </div>
          <div>
            <label htmlFor="mg-ins" className={labelClass} style={labelStyle}>Home Insurance ($ / year, optional)</label>
            <input id="mg-ins" type="number" min="0" step="any" value={insurance}
              onChange={(e) => setInsurance(e.target.value)} placeholder="e.g. 1800"
              className={inputClass} style={inputStyle} />
          </div>
          <div>
            <label htmlFor="mg-pmi" className={labelClass} style={labelStyle}>PMI (% of loan / year, if down payment under 20%)</label>
            <input id="mg-pmi" type="number" min="0" step="any" value={pmiRate}
              onChange={(e) => setPmiRate(e.target.value)} placeholder="e.g. 0.5"
              className={inputClass} style={inputStyle} />
          </div>
          <div>
            <label htmlFor="mg-hoa" className={labelClass} style={labelStyle}>HOA Dues ($ / month, optional)</label>
            <input id="mg-hoa" type="number" min="0" step="any" value={hoa}
              onChange={(e) => setHoa(e.target.value)} placeholder="e.g. 250"
              className={inputClass} style={inputStyle} />
          </div>
          <div>
            <label htmlFor="mg-extra" className={labelClass} style={labelStyle}>Extra Principal Payment ($ / month, optional)</label>
            <input id="mg-extra" type="number" min="0" step="any" value={extra}
              onChange={(e) => setExtra(e.target.value)} placeholder="e.g. 200"
              className={inputClass} style={inputStyle} />
          </div>
        </div>
      </div>

      {error && (
        <p className="rounded-lg border px-4 py-2 text-sm"
          style={{ borderColor: "var(--coral)", color: "var(--coral)", backgroundColor: "color-mix(in srgb,var(--coral) 8%,transparent)" }}>
          {error}
        </p>
      )}

      <div className="flex gap-3">
        <Btn variant="primary" size="lg" onClick={calculate}>Calculate</Btn>
        <Btn variant="secondary" onClick={reset}>Reset</Btn>
      </div>

      {result && (
        <div className="rounded-xl border p-5 space-y-4"
          style={{ borderColor: "var(--border)", backgroundColor: "var(--bg-surface)" }}>
          <h3 className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>Your Mortgage Payment</h3>
          <div className="grid gap-3 sm:grid-cols-3">
            {[
              { label: "Monthly Payment (total)", value: `$${fmt(result.monthlyTotal)}`, primary: true },
              { label: "Principal & Interest", value: `$${fmt(result.monthlyPI)}` },
              { label: "Loan Amount", value: `$${fmt(result.loanAmount, 0)}` },
            ].map(({ label, value, primary }) => (
              <div key={label} className="rounded-lg border p-4 text-center"
                style={{ borderColor: "var(--border)", backgroundColor: "var(--bg-elevated)" }}>
                <p className="text-[10px] uppercase tracking-wide" style={{ color: "var(--text-subtle)" }}>{label}</p>
                <p className="mt-1 font-display text-xl font-bold"
                  style={{ color: primary ? "var(--accent-text)" : "var(--text-primary)" }}>{value}</p>
              </div>
            ))}
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <tbody>
                {[
                  ["Principal & interest", result.monthlyPI],
                  ["Property tax", result.monthlyTax],
                  ["Home insurance", result.monthlyInsurance],
                  ["PMI", result.monthlyPMI],
                  ["HOA dues", result.monthlyHOA],
                ].filter(([, v]) => (v as number) > 0).map(([label, v]) => (
                  <tr key={label as string} className="border-b" style={{ borderColor: "var(--border)" }}>
                    <td className="py-2" style={{ color: "var(--text-muted)" }}>{label}</td>
                    <td className="py-2 text-right font-medium" style={{ color: "var(--text-primary)" }}>${fmt(v as number)}</td>
                  </tr>
                ))}
                <tr>
                  <td className="py-2 font-semibold" style={{ color: "var(--text-primary)" }}>Total monthly payment</td>
                  <td className="py-2 text-right font-semibold" style={{ color: "var(--accent-text)" }}>${fmt(result.monthlyTotal)}</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            {[
              { label: "Total Interest", value: `$${fmt(result.totalInterest, 0)}` },
              { label: "Total Loan Cost", value: `$${fmt(result.totalCost, 0)}` },
              { label: "Payoff Time", value: payoffLabel },
            ].map(({ label, value }) => (
              <div key={label} className="rounded-lg border p-4 text-center"
                style={{ borderColor: "var(--border)", backgroundColor: "var(--bg-elevated)" }}>
                <p className="text-[10px] uppercase tracking-wide" style={{ color: "var(--text-subtle)" }}>{label}</p>
                <p className="mt-1 font-display text-lg font-bold" style={{ color: "var(--text-primary)" }}>{value}</p>
              </div>
            ))}
          </div>

          {result.interestSaved > 0.5 && (
            <p className="text-sm" style={{ color: "var(--text-muted)" }}>
              Your extra payments save about <strong style={{ color: "var(--accent-text)" }}>${fmt(result.interestSaved, 0)}</strong> in
              interest and clear the loan in {payoffLabel}.
            </p>
          )}

          <div className="overflow-x-auto">
            <h4 className="mb-2 text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--text-subtle)" }}>
              Year-by-Year Amortization
            </h4>
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b text-left" style={{ borderColor: "var(--border)" }}>
                  <th className="py-2 font-medium" style={{ color: "var(--text-muted)" }}>Year</th>
                  <th className="py-2 text-right font-medium" style={{ color: "var(--text-muted)" }}>Principal Paid</th>
                  <th className="py-2 text-right font-medium" style={{ color: "var(--text-muted)" }}>Interest Paid</th>
                  <th className="py-2 text-right font-medium" style={{ color: "var(--text-muted)" }}>Balance</th>
                </tr>
              </thead>
              <tbody>
                {result.yearly.map((row) => (
                  <tr key={row.year} className="border-b" style={{ borderColor: "var(--border)" }}>
                    <td className="py-1.5" style={{ color: "var(--text-muted)" }}>{row.year}</td>
                    <td className="py-1.5 text-right" style={{ color: "var(--text-primary)" }}>${fmt(row.principal, 0)}</td>
                    <td className="py-1.5 text-right" style={{ color: "var(--text-primary)" }}>${fmt(row.interest, 0)}</td>
                    <td className="py-1.5 text-right font-medium" style={{ color: "var(--text-primary)" }}>${fmt(row.balance, 0)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
