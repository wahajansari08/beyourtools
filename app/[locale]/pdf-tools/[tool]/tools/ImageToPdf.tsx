"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import PdfDropzone from "@/components/PdfDropzone";
import { DownloadBtn, formatBytes } from "@/components/PdfToolShell";
import SegmentedControl from "@/components/SegmentedControl";
import StatusBanner from "@/components/StatusBanner";
import { imagesToPdf, type ImagesToPdfOptions } from "@/lib/pdf/image-convert";

const ACCEPT =
  ".jpg,.jpeg,.png,.webp,.gif,.bmp,.avif,.svg,image/jpeg,image/png,image/webp,image/gif,image/bmp,image/avif,image/svg+xml";

interface StagedFile {
  id: number;
  file: File;
  thumbUrl: string;
}

type PageSize = NonNullable<ImagesToPdfOptions["pageSize"]>;
type Orientation = NonNullable<ImagesToPdfOptions["orientation"]>;

let nextId = 1;

export default function ImageToPdf() {
  const [staged, setStaged] = useState<StagedFile[]>([]);
  const [pageSize, setPageSize] = useState<PageSize>("fit");
  const [orientation, setOrientation] = useState<Orientation>("auto");
  const [margin, setMargin] = useState<"0" | "10" | "20">("0");
  const [status, setStatus] = useState<"idle" | "processing" | "done" | "error">("idle");
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState<{ url: string; size: number; pageCount: number } | null>(null);
  const [skipped, setSkipped] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);
  const stagedRef = useRef<StagedFile[]>([]);
  stagedRef.current = staged;

  // Revoke thumbnail URLs on unmount.
  useEffect(
    () => () => {
      stagedRef.current.forEach((s) => URL.revokeObjectURL(s.thumbUrl));
    },
    []
  );

  const addFiles = useCallback((files: File[]) => {
    setStatus("idle");
    setResult((r) => {
      if (r) URL.revokeObjectURL(r.url);
      return null;
    });
    setError(null);
    setSkipped([]);
    setStaged((prev) => [
      ...prev,
      ...files.map((file) => ({ id: nextId++, file, thumbUrl: URL.createObjectURL(file) })),
    ]);
  }, []);

  const removeFile = useCallback((id: number) => {
    setStaged((prev) => {
      const target = prev.find((s) => s.id === id);
      if (target) URL.revokeObjectURL(target.thumbUrl);
      return prev.filter((s) => s.id !== id);
    });
  }, []);

  const moveFile = useCallback((id: number, dir: -1 | 1) => {
    setStaged((prev) => {
      const i = prev.findIndex((s) => s.id === id);
      const j = i + dir;
      if (i < 0 || j < 0 || j >= prev.length) return prev;
      const next = [...prev];
      [next[i], next[j]] = [next[j], next[i]];
      return next;
    });
  }, []);

  const convert = useCallback(async () => {
    if (!staged.length) return;
    setStatus("processing");
    setProgress(0);
    setError(null);
    setSkipped([]);
    const res = await imagesToPdf(
      staged.map((s) => s.file),
      {
        pageSize,
        orientation,
        marginMm: Number(margin),
        // One overall bar for the whole job: done/total across all files.
        onProgress: (done, total) => setProgress(Math.round((done / total) * 100)),
      }
    );
    setSkipped(res.skipped);
    if (res.error || !res.blob) {
      setStatus("error");
      setError(res.error ?? "Conversion failed.");
      return;
    }
    setResult({ url: URL.createObjectURL(res.blob), size: res.blob.size, pageCount: res.pageCount });
    setStatus("done");
  }, [staged, pageSize, orientation, margin]);

  const reset = useCallback(() => {
    staged.forEach((s) => URL.revokeObjectURL(s.thumbUrl));
    if (result) URL.revokeObjectURL(result.url);
    setStaged([]);
    setResult(null);
    setSkipped([]);
    setError(null);
    setProgress(0);
    setStatus("idle");
  }, [staged, result]);

  return (
    <div className="space-y-4">
      {status !== "processing" && (
        <PdfDropzone
          accept={ACCEPT}
          multiple
          onFiles={addFiles}
          label="Drop image(s) here"
          sublabel="JPG, PNG, WebP, GIF, BMP, AVIF, or SVG. Mix formats freely, add more in batches."
        />
      )}

      {staged.length > 0 && status !== "processing" && (
        <>
          <ol className="space-y-2" aria-label="Images in PDF order">
            {staged.map((s, i) => (
              <li
                key={s.id}
                className="flex items-center gap-3 rounded-lg border px-3 py-2"
                style={{ borderColor: "var(--border)", backgroundColor: "var(--bg-surface)" }}
              >
                <span className="w-6 shrink-0 text-center text-xs font-semibold" style={{ color: "var(--text-subtle)" }}>
                  {i + 1}
                </span>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={s.thumbUrl}
                  alt=""
                  className="h-10 w-10 shrink-0 rounded object-cover"
                  style={{ backgroundColor: "var(--bg-elevated)" }}
                />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm" style={{ color: "var(--text-secondary)" }}>
                    {s.file.name}
                  </span>
                  <span className="block text-xs" style={{ color: "var(--text-subtle)" }}>
                    {formatBytes(s.file.size)}
                  </span>
                </span>
                <span className="flex shrink-0 gap-1">
                  <button
                    type="button"
                    aria-label={`Move ${s.file.name} up`}
                    disabled={i === 0}
                    onClick={() => moveFile(s.id, -1)}
                    className="focus-ring rounded border px-2 py-1 text-xs disabled:opacity-40"
                    style={{ borderColor: "var(--border)", color: "var(--text-muted)" }}
                  >
                    ↑
                  </button>
                  <button
                    type="button"
                    aria-label={`Move ${s.file.name} down`}
                    disabled={i === staged.length - 1}
                    onClick={() => moveFile(s.id, 1)}
                    className="focus-ring rounded border px-2 py-1 text-xs disabled:opacity-40"
                    style={{ borderColor: "var(--border)", color: "var(--text-muted)" }}
                  >
                    ↓
                  </button>
                  <button
                    type="button"
                    aria-label={`Remove ${s.file.name}`}
                    onClick={() => removeFile(s.id)}
                    className="focus-ring rounded border px-2 py-1 text-xs"
                    style={{ borderColor: "var(--border)", color: "var(--text-muted)" }}
                  >
                    ✕
                  </button>
                </span>
              </li>
            ))}
          </ol>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <SegmentedControl
              label="Page size"
              value={pageSize}
              onChange={setPageSize}
              options={[
                { value: "fit", label: "Fit image" },
                { value: "a4", label: "A4" },
                { value: "letter", label: "Letter" },
              ]}
            />
            {pageSize !== "fit" && (
              <SegmentedControl
                label="Orientation"
                value={orientation}
                onChange={setOrientation}
                options={[
                  { value: "auto", label: "Auto" },
                  { value: "portrait", label: "Portrait" },
                  { value: "landscape", label: "Landscape" },
                ]}
              />
            )}
            <SegmentedControl
              label="Margin"
              value={margin}
              onChange={setMargin}
              options={[
                { value: "0", label: "None" },
                { value: "10", label: "Small" },
                { value: "20", label: "Large" },
              ]}
            />
          </div>

          <button
            type="button"
            onClick={convert}
            className="focus-ring inline-flex items-center gap-2 rounded-md px-5 py-2.5 text-sm font-semibold transition hover:opacity-90"
            style={{ backgroundColor: "var(--accent)", color: "var(--accent-fg)" }}
          >
            Convert {staged.length} image{staged.length === 1 ? "" : "s"} to PDF
          </button>
        </>
      )}

      {status === "processing" && (
        <div
          className="rounded-xl border-2 border-dashed p-10 text-center"
          style={{ borderColor: "var(--border-strong)", backgroundColor: "var(--bg-surface)" }}
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={progress}
          aria-label="Building PDF"
        >
          <p className="text-sm" style={{ color: "var(--text-muted)" }}>
            Building PDF… {progress}%
          </p>
          <div
            className="mx-auto mt-4 h-2 w-full max-w-md overflow-hidden rounded-full"
            style={{ backgroundColor: "var(--bg-elevated)" }}
          >
            <div
              className="h-full rounded-full transition-all duration-200"
              style={{ width: `${progress}%`, backgroundColor: "var(--accent)" }}
            />
          </div>
        </div>
      )}

      {error && <StatusBanner type="error" message={error} />}
      {skipped.length > 0 && (
        <StatusBanner
          type="info"
          message={`Skipped ${skipped.length} file${skipped.length === 1 ? "" : "s"} this browser cannot decode: ${skipped.join(", ")}. HEIC and TIFF need converting to JPG first.`}
        />
      )}
      {status === "done" && result && (
        <>
          <StatusBanner
            type="success"
            message={`PDF created with ${result.pageCount} page(s) - ${formatBytes(result.size)}.`}
          />
          <div className="flex flex-wrap gap-3">
            <DownloadBtn href={result.url} filename="images-to-pdf.pdf" label="Download PDF" />
            <button
              type="button"
              onClick={reset}
              className="focus-ring inline-flex items-center gap-2 rounded-md border px-5 py-2.5 text-sm font-medium transition"
              style={{ borderColor: "var(--border-strong)", color: "var(--text-secondary)", backgroundColor: "var(--bg-elevated)" }}
            >
              Convert more images
            </button>
          </div>
        </>
      )}
    </div>
  );
}
