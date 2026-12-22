"use client";
import { useMemo, useState } from "react";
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

const PRESETS = [10, 15, 18, 20, 25];

export default function TipClient() {
  const [bill, setBill] = useState("");
  const [tipPercent, setTipPercent] = useState("18");
  const [people, setPeople] = useState("1");
  const [tax, setTax] = useState("");
  const [tipOnPreTax, setTipOnPreTax] = useState(false);
  const [roundUp, setRoundUp] = useState(false);

  const result = useMemo(() => {
    const billAmt = parseFloat(bill);
    const pct = parseFloat(tipPercent);
    const count = parseInt(people, 10);
    const taxAmt = Math.max(0, parseFloat(tax) || 0);
    if (!billAmt || billAmt <= 0 || Number.isNaN(pct) || pct < 0) return null;
    if (!count || count < 1) return null;

    const tipBase = tipOnPreTax ? Math.max(0, billAmt - taxAmt) : billAmt;
    const tip = (tipBase * pct) / 100;
    const total = billAmt + tip;
    let perPerson = total / count;
    let perPersonTip = tip / count;
    let roundedTotal = total;
    if (roundUp) {
      perPerson = Math.ceil(perPerson);
      roundedTotal = perPerson * count;
      perPersonTip = Math.max(0, roundedTotal - billAmt) / count;
    }
    return { tip, total, perPerson, perPersonTip, count, roundedTotal };
  }, [bill, tipPercent, people, tax, tipOnPreTax, roundUp]);

  function reset() {
    setBill(""); setTipPercent("18"); setPeople("1"); setTax("");
    setTipOnPreTax(false); setRoundUp(false);
  }

  return (
    <div className="space-y-5">
      <div className="rounded-xl border p-5 space-y-4"
        style={{ borderColor: "var(--border)", backgroundColor: "var(--bg-surface)" }}>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="tip-bill" className={labelClass} style={labelStyle}>Bill Amount ($)</label>
            <input id="tip-bill" type="number" min="0" step="any" value={bill}
              onChange={(e) => setBill(e.target.value)} placeholder="e.g. 86.40"
              className={inputClass} style={inputStyle} />
          </div>
          <div>
            <label htmlFor="tip-people" className={labelClass} style={labelStyle}>Split Between (people)</label>
            <input id="tip-people" type="number" min="1" max="100" step="1" value={people}
              onChange={(e) => setPeople(e.target.value)} placeholder="1"
              className={inputClass} style={inputStyle} />
          </div>
        </div>

        <div>
          <p className="mb-2 text-xs font-medium" style={{ color: "var(--text-muted)" }}>Tip Percentage</p>
          <div className="flex flex-wrap items-center gap-2" role="group">
            {PRESETS.map((p) => (
              <Btn key={p} variant="toggle" size="sm" onClick={() => setTipPercent(String(p))}
                selected={tipPercent === String(p)}>{p}%</Btn>
            ))}
            <div className="flex items-center gap-1">
              <input id="tip-custom" type="number" min="0" step="any" value={tipPercent}
                onChange={(e) => setTipPercent(e.target.value)} aria-label="Custom tip percentage"
                className="focus-ring w-20 rounded-lg border px-3 py-2 text-sm" style={inputStyle} />
              <span className="text-sm" style={{ color: "var(--text-muted)" }}>%</span>
            </div>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="tip-tax" className={labelClass} style={labelStyle}>Tax Included in Bill ($, optional)</label>
            <input id="tip-tax" type="number" min="0" step="any" value={tax}
              onChange={(e) => setTax(e.target.value)} placeholder="e.g. 6.91"
              className={inputClass} style={inputStyle} />
          </div>
          <div className="flex flex-wrap items-end gap-2 pb-0.5">
            <Btn variant="toggle" size="sm" onClick={() => setTipOnPreTax(!tipOnPreTax)} selected={tipOnPreTax}>
              Tip on pre-tax amount
            </Btn>
            <Btn variant="toggle" size="sm" onClick={() => setRoundUp(!roundUp)} selected={roundUp}>
              Round up per person
            </Btn>
          </div>
        </div>
      </div>

      <div className="flex gap-3">
        <Btn variant="secondary" onClick={reset}>Reset</Btn>
      </div>

      {result && (
        <div className="rounded-xl border p-5 space-y-4"
          style={{ borderColor: "var(--border)", backgroundColor: "var(--bg-surface)" }}>
          <h3 className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>Tip &amp; Split</h3>
          <div className="grid gap-3 sm:grid-cols-3">
            {[
              { label: result.count > 1 ? "Each Person Pays" : "Total to Pay", value: `$${fmt(result.perPerson)}`, primary: true },
              { label: "Tip Amount", value: `$${fmt(result.tip)}` },
              { label: "Total Bill + Tip", value: `$${fmt(roundUp ? result.roundedTotal : result.total)}` },
            ].map(({ label, value, primary }) => (
              <div key={label} className="rounded-lg border p-4 text-center"
                style={{ borderColor: "var(--border)", backgroundColor: "var(--bg-elevated)" }}>
                <p className="text-[10px] uppercase tracking-wide" style={{ color: "var(--text-subtle)" }}>{label}</p>
                <p className="mt-1 font-display text-xl font-bold"
                  style={{ color: primary ? "var(--accent-text)" : "var(--text-primary)" }}>{value}</p>
              </div>
            ))}
          </div>
          {result.count > 1 && (
            <p className="text-sm" style={{ color: "var(--text-muted)" }}>
              Split {result.count} ways: each person pays <strong style={{ color: "var(--text-primary)" }}>${fmt(result.perPerson)}</strong>,
              of which ${fmt(result.perPersonTip)} is tip.
              {roundUp && " Rounded up to whole dollars, so the effective tip is slightly higher."}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
