/**
 * PDF ↔ image conversion helpers (browser-only).
 *
 * PDF → JPG / PNG  : Uses pdf.js (loaded from CDN) to render each page
 *                    to a canvas, then exports as image blobs.
 *
 * JPG / PNG → PDF  : Uses jsPDF (loaded from CDN) to embed images into
 *                    a new PDF document.
 *
 * HTML → PDF       : Uses jsPDF html() plugin.
 */

declare global {
  interface Window {
    pdfjsLib: any;
    jspdf: any;
  }
}

// ─── CDN loaders ──────────────────────────────────────────────────────────────

let _pdfjsPromise: Promise<any> | null = null;

export function loadPdfJs(): Promise<any> {
  if (typeof window === "undefined") return Promise.reject(new Error("Server-side"));
  if (window.pdfjsLib) return Promise.resolve(window.pdfjsLib);
  if (_pdfjsPromise) return _pdfjsPromise;
  _pdfjsPromise = new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js";
    s.crossOrigin = "anonymous";
    s.onload = () => {
      window.pdfjsLib.GlobalWorkerOptions.workerSrc =
        "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
      resolve(window.pdfjsLib);
    };
    s.onerror = () => reject(new Error("Failed to load pdf.js"));
    document.head.appendChild(s);
  });
  return _pdfjsPromise;
}

let _jsPdfPromise: Promise<any> | null = null;

export function loadJsPdf(): Promise<any> {
  if (typeof window === "undefined") return Promise.reject(new Error("Server-side"));
  if (window.jspdf) return Promise.resolve(window.jspdf);
  if (_jsPdfPromise) return _jsPdfPromise;
  _jsPdfPromise = new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = "https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js";
    s.crossOrigin = "anonymous";
    s.onload = () => resolve(window.jspdf);
    s.onerror = () => reject(new Error("Failed to load jsPDF"));
    document.head.appendChild(s);
  });
  return _jsPdfPromise;
}

// ─── Types ────────────────────────────────────────────────────────────────────

export interface PageImageResult {
  page: number;
  blob: Blob;
  width: number;
  height: number;
}

export interface PdfFromImagesResult {
  blob: Blob | null;
  error: string | null;
  pageCount: number;
  /** Names of files the browser could not decode (skipped, not fatal). */
  skipped: string[];
}

export interface ImagesToPdfOptions {
  /** "fit" sizes each page to its image; "a4"/"letter" use standard pages. */
  pageSize?: "fit" | "a4" | "letter";
  /** Only applies to a4/letter. "auto" picks per image aspect ratio. */
  orientation?: "auto" | "portrait" | "landscape";
  /** Margin around the image on each page, in millimetres. */
  marginMm?: number;
  /** Overall job progress: called after each file, done goes 1..total once. */
  onProgress?: (done: number, total: number) => void;
}

// ─── PDF → Images (pdf.js) ────────────────────────────────────────────────────

export async function pdfToImages(
  bytes: Uint8Array,
  format: "jpeg" | "png" = "jpeg",
  scale = 1.5
): Promise<{ pages: PageImageResult[]; error: string | null }> {
  try {
    const pdfjsLib = await loadPdfJs();
    const loadingTask = pdfjsLib.getDocument({ data: bytes });
    const pdf = await loadingTask.promise;
    const numPages = pdf.numPages;
    const pages: PageImageResult[] = [];

    // Reuse a single canvas across pages to avoid continuous DOM allocations
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d", { alpha: false, willReadFrequently: false })!;

    for (let i = 1; i <= numPages; i++) {
      const page = await pdf.getPage(i);
      const viewport = page.getViewport({ scale });
      canvas.width  = Math.floor(viewport.width);
      canvas.height = Math.floor(viewport.height);
      await page.render({ canvasContext: ctx, viewport }).promise;

      const mime = format === "jpeg" ? "image/jpeg" : "image/png";
      const blob = await new Promise<Blob>((resolve, reject) =>
        canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("Canvas toBlob failed"))), mime, 0.92)
      );
      pages.push({ page: i, blob, width: canvas.width, height: canvas.height });
    }
    return { pages, error: null };
  } catch (e) {
    return { pages: [], error: e instanceof Error ? e.message : "PDF render failed" };
  }
}

// ─── Images → PDF (jsPDF) ────────────────────────────────────────────────────

/**
 * Decode one image file to a canvas at full resolution.
 * Works for every format the browser itself can decode: JPG, PNG, WebP,
 * GIF (first frame), BMP, AVIF and SVG in browsers that support them.
 * HEIC/HEIF, TIFF, PSD and similar formats have no browser decoder, so
 * those files reject here and the caller reports them as skipped.
 */
async function decodeImageToCanvas(file: File): Promise<HTMLCanvasElement> {
  if (typeof createImageBitmap === "function") {
    try {
      // "from-image" applies EXIF orientation so phone photos are not sideways.
      const bmp = await createImageBitmap(file, { imageOrientation: "from-image" } as ImageBitmapOptions);
      const canvas = document.createElement("canvas");
      canvas.width = bmp.width;
      canvas.height = bmp.height;
      canvas.getContext("2d")!.drawImage(bmp, 0, 0);
      bmp.close();
      if (canvas.width > 0 && canvas.height > 0) return canvas;
    } catch {
      // Fall through to the <img> decoder.
    }
  }
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error(`Browser cannot decode ${file.name}`));
      el.src = url;
    });
    const canvas = document.createElement("canvas");
    canvas.width = img.naturalWidth;
    canvas.height = img.naturalHeight;
    if (!canvas.width || !canvas.height) throw new Error(`Browser cannot decode ${file.name}`);
    canvas.getContext("2d")!.drawImage(img, 0, 0);
    return canvas;
  } finally {
    URL.revokeObjectURL(url);
  }
}

const STANDARD_PAGES_MM: Record<"a4" | "letter", [number, number]> = {
  a4: [210, 297],
  letter: [215.9, 279.4],
};

export async function imagesToPdf(
  files: File[],
  options: ImagesToPdfOptions = {}
): Promise<PdfFromImagesResult> {
  if (!files.length) return { blob: null, error: "No images selected.", pageCount: 0, skipped: [] };
  const pageSize = options.pageSize ?? "fit";
  const orientation = options.orientation ?? "auto";
  const margin = Math.max(0, options.marginMm ?? 0);
  const skipped: string[] = [];
  try {
    const { jsPDF } = await loadJsPdf();
    let doc: any = null;
    let pageCount = 0;

    for (let idx = 0; idx < files.length; idx++) {
      const file = files[idx];
      let canvas: HTMLCanvasElement;
      try {
        canvas = await decodeImageToCanvas(file);
      } catch {
        skipped.push(file.name);
        options.onProgress?.(idx + 1, files.length);
        continue;
      }

      // PNG/GIF/SVG sources keep transparency via PNG embedding; photographic
      // formats embed as high-quality JPEG to keep the PDF small.
      const keepAlpha = /png|gif|svg/.test(file.type) || /\.(png|gif|svg)$/i.test(file.name);
      let imgData: string;
      let imgFormat: "PNG" | "JPEG";
      if (keepAlpha) {
        imgData = canvas.toDataURL("image/png");
        imgFormat = "PNG";
      } else {
        // Flatten any transparency onto white before JPEG encoding.
        const flat = document.createElement("canvas");
        flat.width = canvas.width;
        flat.height = canvas.height;
        const ctx = flat.getContext("2d")!;
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, flat.width, flat.height);
        ctx.drawImage(canvas, 0, 0);
        imgData = flat.toDataURL("image/jpeg", 0.92);
        imgFormat = "JPEG";
      }

      // Image size in mm at 96 dpi.
      const imgMmW = (canvas.width / 96) * 25.4;
      const imgMmH = (canvas.height / 96) * 25.4;
      const landscape = canvas.width >= canvas.height;

      let pageW: number;
      let pageH: number;
      let drawW: number;
      let drawH: number;
      if (pageSize === "fit") {
        pageW = imgMmW + margin * 2;
        pageH = imgMmH + margin * 2;
        drawW = imgMmW;
        drawH = imgMmH;
      } else {
        const [shortSide, longSide] = STANDARD_PAGES_MM[pageSize];
        const pageLandscape =
          orientation === "landscape" || (orientation === "auto" && landscape);
        pageW = pageLandscape ? longSide : shortSide;
        pageH = pageLandscape ? shortSide : longSide;
        const availW = Math.max(10, pageW - margin * 2);
        const availH = Math.max(10, pageH - margin * 2);
        const scale = Math.min(availW / imgMmW, availH / imgMmH);
        drawW = imgMmW * scale;
        drawH = imgMmH * scale;
      }
      const x = (pageW - drawW) / 2;
      const y = (pageH - drawH) / 2;
      const pageOrientation = pageW >= pageH ? "landscape" : "portrait";

      if (!doc) {
        doc = new jsPDF({ orientation: pageOrientation, unit: "mm", format: [pageW, pageH] });
      } else {
        doc.addPage([pageW, pageH], pageOrientation);
      }
      doc.addImage(imgData, imgFormat, x, y, drawW, drawH);
      pageCount++;
      options.onProgress?.(idx + 1, files.length);
    }

    if (!doc || pageCount === 0) {
      return {
        blob: null,
        error:
          "None of the selected files could be decoded by this browser. JPG, PNG, WebP, GIF, BMP, AVIF and SVG images work; HEIC and TIFF do not.",
        pageCount: 0,
        skipped,
      };
    }
    const pdfBytes = doc.output("arraybuffer") as ArrayBuffer;
    return {
      blob: new Blob([pdfBytes], { type: "application/pdf" }),
      error: null,
      pageCount,
      skipped,
    };
  } catch (e) {
    return {
      blob: null,
      error: e instanceof Error ? e.message : "Image to PDF failed",
      pageCount: 0,
      skipped,
    };
  }
}

// ─── HTML → PDF (jsPDF) ──────────────────────────────────────────────────────

export async function htmlToPdf(htmlContent: string): Promise<{ blob: Blob | null; error: string | null }> {
  if (!htmlContent.trim()) return { blob: null, error: "HTML content is empty." };
  try {
    const { jsPDF } = await loadJsPdf();
    const doc = new jsPDF({ unit: "mm", format: "a4" });

    // Create a hidden iframe to render the HTML, then use jsPDF html()
    const container = document.createElement("div");
    container.style.cssText = "position:fixed;left:-9999px;top:0;width:794px;background:#fff;color:#000;font-family:Georgia,serif;padding:32px;box-sizing:border-box;";
    container.innerHTML = htmlContent;
    document.body.appendChild(container);

    await new Promise<void>((resolve, reject) => {
      doc.html(container, {
        callback: (d: any) => { resolve(); },
        x: 10, y: 10, width: 190, windowWidth: 794,
      });
      // Fallback timeout
      setTimeout(resolve, 5000);
    });

    document.body.removeChild(container);
    const pdfBytes = doc.output("arraybuffer") as ArrayBuffer;
    return { blob: new Blob([pdfBytes], { type: "application/pdf" }), error: null };
  } catch (e) {
    return { blob: null, error: e instanceof Error ? e.message : "HTML to PDF failed" };
  }
}
