"use client";

import { useMemo, useState } from "react";
import Btn from "@/components/Btn";

/**
 * Line-level diff via longest common subsequence, with word-level
 * highlighting inside paired changed lines. Common prefix/suffix lines
 * are trimmed before the DP table so large similar texts stay fast.
 */

type LineKind = "same" | "added" | "removed" | "changed";

interface DiffRow {
  kind: LineKind;
  /** Original line (for same/removed/changed) */
  left?: string;
  /** New line (for same/added/changed) */
  right?: string;
}

const MAX_DP_CELLS = 4_000_000;

function normalize(line: string, ignoreCase: boolean, ignoreWhitespace: boolean): string {
  let s = line;
  if (ignoreWhitespace) s = s.replace(/\s+/g, " ").trim();
  if (ignoreCase) s = s.toLowerCase();
  return s;
}

/** LCS-based diff of two string arrays. Returns ops in order. */
function diffArrays(a: string[], b: string[]): { type: "same" | "del" | "add"; aIndex?: number; bIndex?: number }[] {
  const n = a.length;
  const m = b.length;
  // DP table of LCS lengths, (n+1) x (m+1)
  const dp: Uint32Array[] = Array.from({ length: n + 1 }, () => new Uint32Array(m + 1));
  for (let i = n - 1; i >= 0; i--) {
    for (let j = m - 1; j >= 0; j--) {
      dp[i][j] = a[i] === b[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
    }
  }
  const ops: { type: "same" | "del" | "add"; aIndex?: number; bIndex?: number }[] = [];
  let i = 0;
  let j = 0;
  while (i < n && j < m) {
    if (a[i] === b[j]) {
      ops.push({ type: "same", aIndex: i, bIndex: j });
      i++; j++;
    } else if (dp[i + 1][j] >= dp[i][j + 1]) {
      ops.push({ type: "del", aIndex: i });
      i++;
    } else {
      ops.push({ type: "add", bIndex: j });
      j++;
    }
  }
  while (i < n) { ops.push({ type: "del", aIndex: i }); i++; }
  while (j < m) { ops.push({ type: "add", bIndex: j }); j++; }
  return ops;
}

function computeDiff(
  leftText: string,
  rightText: string,
  ignoreCase: boolean,
  ignoreWhitespace: boolean
): { rows: DiffRow[]; tooLarge: boolean } {
  const leftLines = leftText.split("\n");
  const rightLines = rightText.split("\n");
  const leftNorm = leftLines.map((l) => normalize(l, ignoreCase, ignoreWhitespace));
  const rightNorm = rightLines.map((l) => normalize(l, ignoreCase, ignoreWhitespace));

  // Trim common prefix/suffix to shrink the DP table.
  let start = 0;
  while (
    start < leftNorm.length &&
    start < rightNorm.length &&
    leftNorm[start] === rightNorm[start]
  ) start++;
  let endA = leftNorm.length;
  let endB = rightNorm.length;
  while (endA > start && endB > start && leftNorm[endA - 1] === rightNorm[endB - 1]) {
    endA--; endB--;
  }

  const midA = leftNorm.slice(start, endA);
  const midB = rightNorm.slice(start, endB);
  if (midA.length * midB.length > MAX_DP_CELLS) {
    return { rows: [], tooLarge: true };
  }

  const rows: DiffRow[] = [];
  for (let k = 0; k < start; k++) {
    rows.push({ kind: "same", left: leftLines[k], right: rightLines[k] });
  }

  const ops = diffArrays(midA, midB);
  // Pair up consecutive del/add runs into "changed" rows for word highlighting.
  let idx = 0;
  while (idx < ops.length) {
    if (ops[idx].type === "same") {
      const op = ops[idx];
      rows.push({
        kind: "same",
        left: leftLines[start + (op.aIndex ?? 0)],
        right: rightLines[start + (op.bIndex ?? 0)],
      });
      idx++;
    } else {
      const dels: number[] = [];
      const adds: number[] = [];
      while (idx < ops.length && ops[idx].type !== "same") {
        if (ops[idx].type === "del") dels.push(ops[idx].aIndex ?? 0);
        else adds.push(ops[idx].bIndex ?? 0);
        idx++;
      }
      const paired = Math.min(dels.length, adds.length);
      for (let k = 0; k < paired; k++) {
        rows.push({
          kind: "changed",
          left: leftLines[start + dels[k]],
          right: rightLines[start + adds[k]],
        });
      }
      for (let k = paired; k < dels.length; k++) {
        rows.push({ kind: "removed", left: leftLines[start + dels[k]] });
      }
      for (let k = paired; k < adds.length; k++) {
        rows.push({ kind: "added", right: rightLines[start + adds[k]] });
      }
    }
  }

  for (let k = endA; k < leftLines.length; k++) {
    const offset = k - endA;
    rows.push({ kind: "same", left: leftLines[k], right: rightLines[endB + offset] });
  }

  return { rows, tooLarge: false };
}

/** Word-level highlight segments for a changed line pair. */
function wordSegments(
  left: string,
  right: string,
  ignoreCase: boolean
): { leftSegs: { text: string; changed: boolean }[]; rightSegs: { text: string; changed: boolean }[] } {
  const tokenize = (s: string) => s.split(/(\s+)/).filter((t) => t.length > 0);
  const a = tokenize(left);
  const b = tokenize(right);
  const norm = (t: string) => (ignoreCase ? t.toLowerCase() : t);
  if (a.length * b.length > MAX_DP_CELLS) {
    return {
      leftSegs: [{ text: left, changed: true }],
      rightSegs: [{ text: right, changed: true }],
    };
  }
  const ops = diffArrays(a.map(norm), b.map(norm));
  const leftSegs: { text: string; changed: boolean }[] = [];
  const rightSegs: { text: string; changed: boolean }[] = [];
  for (const op of ops) {
    if (op.type === "same") {
      leftSegs.push({ text: a[op.aIndex ?? 0], changed: false });
      rightSegs.push({ text: b[op.bIndex ?? 0], changed: false });
    } else if (op.type === "del") {
      leftSegs.push({ text: a[op.aIndex ?? 0], changed: true });
    } else {
      rightSegs.push({ text: b[op.bIndex ?? 0], changed: true });
    }
  }
  return { leftSegs, rightSegs };
}

const textareaClass = "focus-ring w-full rounded-lg border px-3 py-2 font-mono text-sm";
const textareaStyle = {
  borderColor: "var(--border-strong)",
  backgroundColor: "var(--bg-elevated)",
  color: "var(--text-primary)",
  minHeight: "180px",
} as const;

export default function TextDiffClient() {
  const [left, setLeft] = useState("");
  const [right, setRight] = useState("");
  const [ignoreCase, setIgnoreCase] = useState(false);
  const [ignoreWhitespace, setIgnoreWhitespace] = useState(false);
  const [showUnchanged, setShowUnchanged] = useState(true);

  const { rows, tooLarge } = useMemo(() => {
    if (left === "" && right === "") return { rows: [] as DiffRow[], tooLarge: false };
    return computeDiff(left, right, ignoreCase, ignoreWhitespace);
  }, [left, right, ignoreCase, ignoreWhitespace]);

  const stats = useMemo(() => {
    let added = 0, removed = 0, changed = 0, same = 0;
    for (const r of rows) {
      if (r.kind === "added") added++;
      else if (r.kind === "removed") removed++;
      else if (r.kind === "changed") changed++;
      else same++;
    }
    return { added, removed, changed, same };
  }, [rows]);

  const visibleRows = showUnchanged ? rows : rows.filter((r) => r.kind !== "same");
  const hasInput = left !== "" || right !== "";
  const identical = hasInput && !tooLarge && stats.added === 0 && stats.removed === 0 && stats.changed === 0;

  function renderChanged(row: DiffRow, key: number) {
    const { leftSegs, rightSegs } = wordSegments(row.left ?? "", row.right ?? "", ignoreCase);
    return (
      <div key={key}>
        <div className="px-3 py-1 font-mono text-sm whitespace-pre-wrap break-words"
          style={{ backgroundColor: "color-mix(in srgb,var(--coral) 10%,transparent)", color: "var(--text-primary)" }}>
          <span aria-hidden="true" style={{ color: "var(--coral)" }}>- </span>
          {leftSegs.map((s, i) => (
            <span key={i} style={s.changed ? { backgroundColor: "color-mix(in srgb,var(--coral) 32%,transparent)", borderRadius: "2px" } : undefined}>
              {s.text}
            </span>
          ))}
        </div>
        <div className="px-3 py-1 font-mono text-sm whitespace-pre-wrap break-words"
          style={{ backgroundColor: "color-mix(in srgb,#22c55e 10%,transparent)", color: "var(--text-primary)" }}>
          <span aria-hidden="true" style={{ color: "#22c55e" }}>+ </span>
          {rightSegs.map((s, i) => (
            <span key={i} style={s.changed ? { backgroundColor: "color-mix(in srgb,#22c55e 32%,transparent)", borderRadius: "2px" } : undefined}>
              {s.text}
            </span>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label htmlFor="diff-left" className="mb-1 block text-xs font-medium" style={{ color: "var(--text-muted)" }}>
            Original Text
          </label>
          <textarea id="diff-left" value={left} onChange={(e) => setLeft(e.target.value)}
            placeholder="Paste the first version here..." className={textareaClass} style={textareaStyle} />
        </div>
        <div>
          <label htmlFor="diff-right" className="mb-1 block text-xs font-medium" style={{ color: "var(--text-muted)" }}>
            Changed Text
          </label>
          <textarea id="diff-right" value={right} onChange={(e) => setRight(e.target.value)}
            placeholder="Paste the second version here..." className={textareaClass} style={textareaStyle} />
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <Btn variant="toggle" size="sm" onClick={() => setIgnoreCase(!ignoreCase)} selected={ignoreCase}>
          Ignore case
        </Btn>
        <Btn variant="toggle" size="sm" onClick={() => setIgnoreWhitespace(!ignoreWhitespace)} selected={ignoreWhitespace}>
          Ignore whitespace
        </Btn>
        <Btn variant="toggle" size="sm" onClick={() => setShowUnchanged(!showUnchanged)} selected={showUnchanged}>
          Show unchanged lines
        </Btn>
        <Btn variant="secondary" size="sm" onClick={() => { setLeft(""); setRight(""); }}>
          Clear
        </Btn>
      </div>

      {hasInput && tooLarge && (
        <p className="rounded-lg border px-4 py-2 text-sm"
          style={{ borderColor: "var(--coral)", color: "var(--coral)", backgroundColor: "color-mix(in srgb,var(--coral) 8%,transparent)" }}>
          These texts differ in too many places to compare in one pass. Try comparing smaller sections at a time.
        </p>
      )}

      {hasInput && !tooLarge && (
        <div className="rounded-xl border"
          style={{ borderColor: "var(--border)", backgroundColor: "var(--bg-surface)" }}>
          <div className="flex flex-wrap gap-x-4 gap-y-1 border-b px-4 py-3 text-xs font-medium"
            style={{ borderColor: "var(--border)", color: "var(--text-muted)" }}>
            {identical ? (
              <span style={{ color: "var(--accent-text)" }}>The two texts are identical{ignoreCase || ignoreWhitespace ? " (with the selected options)" : ""}.</span>
            ) : (
              <>
                <span style={{ color: "#22c55e" }}>+{stats.added} added</span>
                <span style={{ color: "var(--coral)" }}>-{stats.removed} removed</span>
                <span style={{ color: "var(--accent-text)" }}>{stats.changed} changed</span>
                <span>{stats.same} unchanged</span>
              </>
            )}
          </div>
          <div className="max-h-[600px] overflow-auto py-2">
            {visibleRows.map((row, i) => {
              if (row.kind === "changed") return renderChanged(row, i);
              if (row.kind === "removed") {
                return (
                  <div key={i} className="px-3 py-1 font-mono text-sm whitespace-pre-wrap break-words"
                    style={{ backgroundColor: "color-mix(in srgb,var(--coral) 10%,transparent)", color: "var(--text-primary)" }}>
                    <span aria-hidden="true" style={{ color: "var(--coral)" }}>- </span>{row.left}
                  </div>
                );
              }
              if (row.kind === "added") {
                return (
                  <div key={i} className="px-3 py-1 font-mono text-sm whitespace-pre-wrap break-words"
                    style={{ backgroundColor: "color-mix(in srgb,#22c55e 10%,transparent)", color: "var(--text-primary)" }}>
                    <span aria-hidden="true" style={{ color: "#22c55e" }}>+ </span>{row.right}
                  </div>
                );
              }
              return (
                <div key={i} className="px-3 py-1 font-mono text-sm whitespace-pre-wrap break-words"
                  style={{ color: "var(--text-muted)" }}>
                  <span aria-hidden="true">{"  "}</span>{row.left}
                </div>
              );
            })}
            {visibleRows.length === 0 && !identical && (
              <p className="px-4 py-3 text-sm" style={{ color: "var(--text-muted)" }}>No differences to show.</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
