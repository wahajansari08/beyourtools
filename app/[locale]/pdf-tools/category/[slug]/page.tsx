import { localizeMetadata } from "@/lib/i18n-content";
import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { Link } from "@/i18n/navigation";
import JsonLd from "@/components/JsonLd";
import {
  breadcrumbSchema,
  faqSchema,
  itemListSchema,
  softwareApplicationSchema,
  SITE,
  canonical,
} from "@/lib/seo";
import {
  pdfTools,
  pdfToolCategories,
  pdfToolsByCategory,
  pdfToolHref,
  type PdfToolCategory,
} from "@/lib/pdf-tools-config";
import Btn from "@/components/Btn";

// ── Helpers ───────────────────────────────────────────────────────────────────

function toSlug(cat: string): string {
  return cat.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function fromSlug(slug: string): PdfToolCategory | undefined {
  return pdfToolCategories.find((c) => toSlug(c) === slug);
}

export function generateStaticParams() {
  return pdfToolCategories.map((c) => ({ slug: toSlug(c) }));
}

// ── Category metadata ─────────────────────────────────────────────────────────

const COLORS = [
  { color: "var(--accent-text)",        bg: "color-mix(in srgb,var(--accent-text) 10%,transparent)",   border: "color-mix(in srgb,var(--accent-text) 30%,transparent)"   },
  { color: "var(--accent-text)", bg: "color-mix(in srgb,var(--accent) 10%,transparent)", border: "color-mix(in srgb,var(--accent) 30%,transparent)" },
  { color: "var(--coral)",       bg: "color-mix(in srgb,var(--coral) 10%,transparent)",  border: "color-mix(in srgb,var(--coral) 30%,transparent)"  },
  { color: "var(--accent-text)",        bg: "color-mix(in srgb,var(--accent-text) 10%,transparent)",   border: "color-mix(in srgb,var(--accent-text) 30%,transparent)"   },
  { color: "var(--accent-text)", bg: "color-mix(in srgb,var(--accent) 10%,transparent)", border: "color-mix(in srgb,var(--accent) 30%,transparent)" },
];

const CAT_ICONS: Record<PdfToolCategory, string> = {
  "Convert":           "⇄",
  "Edit & Organize":   "✏️",
  "Security":          "🔒",
  "Extract & Analyze": "🔍",
  "Repair & Compare":  "⚙️",
};

const CAT_META: Record<
  PdfToolCategory,
  { description: string; intro: string; faqs: { question: string; answer: string }[] }
> = {
  "Convert": {
    description:
      "Free PDF converters: PDF to JPG, PNG, text, JSON, CSV, and HTML, and JPG, PNG, mixed images, and HTML to PDF, in your browser with no upload. Word, Excel, and PowerPoint conversions are explained with free methods, because browsers cannot run them.",
    intro:
      "These tools convert between PDF and other formats. Ten of the sixteen run entirely in your browser: PDF pages to JPG or PNG, images or HTML into a PDF, and plain text, JSON, CSV, or HTML out of a PDF. The six Word, Excel, and PowerPoint conversions cannot run reliably in a browser, so those pages explain the limit and link to free methods instead of pretending to convert.",
    faqs: [
      {
        question: "Can I convert a multi-page PDF to images?",
        answer:
          "Yes. PDF to JPG and PDF to PNG render every page and give you a separate image download for each page, named after your file with a page number. There is no ZIP download, so a long PDF means downloading the page images one at a time, and you can skip pages you do not need.",
      },
      {
        question: "What resolution are PDF to JPG and PDF to PNG images?",
        answer:
          "Pages render at 1.5 times their PDF size, about 108 DPI, with no DPI setting to change. An A4 page (595 x 842 points) becomes roughly 892 x 1262 pixels. JPG pages are saved at quality 92 and PNG pages are lossless, both on a white background. That suits screen use and sharing rather than print.",
      },
      {
        question: "Can I combine multiple images into one PDF?",
        answer:
          "Yes. Image to PDF mixes JPG, PNG, WebP, GIF, BMP, AVIF, and SVG files in one batch, lets you reorder them with move buttons, and offers fit-to-image, A4, or Letter pages. JPG to PDF and PNG to PDF each take one format only and keep the order your file picker or drop provides. Animated GIFs contribute their first frame, and HEIC or TIFF files cannot be decoded by the browser, so convert those to JPG first.",
      },
      {
        question: "Does PDF to Text work on every PDF?",
        answer:
          "No, and the tool page says so plainly. PDF to Text, PDF to JSON, PDF to CSV, and PDF to HTML read text stored literally in the file. Most PDFs from Word, Chrome, and LibreOffice compress their page content, which this simple scan cannot read, so those tools report no extractable text even though the words are visible in a viewer. Scanned PDFs have no text layer at all and need OCR first. Formatting, columns, and tables are not preserved either way.",
      },
    ],
  },
  "Edit & Organize": {
    description:
      "Free PDF editing tools that run in your browser: merge, split, extract or delete pages, rotate, watermark, compress, and inspect a PDF. No upload and no sign-up.",
    intro:
      "Organise and modify PDF files without desktop software and without uploading them. Combine PDFs or selected pages into one file, split a large PDF into ranges, remove or rotate pages, add a text watermark, re-save a file smaller where its structure allows, or inspect every page as thumbnails.",
    faqs: [
      {
        question: "How do I merge multiple PDFs into one?",
        answer:
          "Use Merge PDF. Add two or more PDF files, or a single file if you only want some of its pages, arrange the file order or sort A to Z, optionally tick individual pages per file, and merge. Pages are copied without re-encoding, so text and images keep their original quality, and nothing is uploaded.",
      },
      {
        question: "Can I split a PDF by page range?",
        answer:
          "Yes. In Split PDF, type ranges such as 1-3, 5, 7-9 and each comma-separated group becomes its own file. Leave the box blank to split every page into its own file. Page numbers outside the document are ignored.",
      },
      {
        question: "Does compressing a PDF reduce quality?",
        answer:
          "No, because this compressor does not downsample images or re-encode pages. It re-serialises the document structure with object streams, which removes structural overhead. That also means savings are modest and unpredictable: a file that is already tightly packed may barely shrink, and the tool reports that honestly instead of promising a percentage. An optional setting also strips the standard metadata fields.",
      },
      {
        question: "Can I rotate individual pages in a PDF?",
        answer:
          "Yes. Rotate PDF turns selected pages, or every page if you list none, by 90, 180, or 270 degrees. The angle adds to each page's existing rotation, and only the rotation setting changes, so content quality is untouched.",
      },
    ],
  },
  "Security": {
    description:
      "Free PDF security tools in your browser: add AES-256 password protection to a PDF, or remove protection when you know the current password. Your file and password never leave your device.",
    intro:
      "Add or remove password protection entirely in your browser. Protect PDF encrypts with AES-256 and fixed permission settings. Unlock PDF re-saves a document without encryption, but only when you supply its current password. Neither tool uploads your file or password.",
    faqs: [
      {
        question: "What type of encryption does Protect PDF use?",
        answer:
          "AES-256, with no algorithm choice to make. Alongside the user password required to open the file, you may set a separate owner password; if you leave it blank it matches the user password. Protection strength still depends on the password itself, so use a long passphrase you do not reuse elsewhere.",
      },
      {
        question: "Can I remove the password from a PDF I own?",
        answer:
          "Yes, if you know the current password. Unlock PDF loads the document with that password and re-saves it without encryption. It cannot recover or bypass a forgotten password, and a wrong password produces an error rather than a file.",
      },
      {
        question: "Does the password get sent to your server?",
        answer:
          "No. Encryption and decryption happen in your browser memory, and your password and file content never leave your device. That also means there is no recovery copy: if you lose the password to a protected file, keep the unprotected original somewhere safe.",
      },
      {
        question: "Can I choose print, copy, and editing permissions?",
        answer:
          "Not individually. Protect PDF applies a fixed set: low-resolution printing and accessibility access are allowed, while modifying, copying, annotating, form filling, and document assembly are turned off. Reader software is expected to honour these flags, but they are not a substitute for a strong opening password.",
      },
    ],
  },
  "Extract & Analyze": {
    description:
      "View or remove the standard metadata in a PDF, in your browser with no upload, and learn the free OCR options for scanned PDFs that have no text layer.",
    intro:
      "These three pages cover what a PDF reveals about itself and what to do with a scan. PDF Metadata Viewer shows the standard document properties, PDF Metadata Remover clears them before you share a file, and PDF OCR explains why reading a scanned page cannot run reliably in a browser and links to free methods that can.",
    faqs: [
      {
        question: "What metadata does the PDF Metadata Viewer show?",
        answer:
          "The standard document properties: title, author, subject, keywords, creator, and producer, plus creation and modification dates, page count, file size, and the PDF version header. A blank field means that property was never set in the file. Extended XMP packets are a separate layer and are not displayed.",
      },
      {
        question: "Can I extract the images embedded in a PDF here?",
        answer:
          "Not as original embedded files. There is no embedded-image extractor in this category. If you need pages as pictures, PDF to JPG or PDF to PNG in the Convert category renders each page as an image at about 108 DPI, which is a rendering of the page rather than the original image data stored inside it.",
      },
      {
        question: "How accurate is PDF text extraction?",
        answer:
          "It depends on how the PDF stores its text, and on this site it is deliberately limited. PDF to Text reads text stored literally in the file, so PDFs with compressed page content, which includes most files from Word, Chrome, and LibreOffice, report no extractable text. Scanned PDFs contain page images rather than text and need OCR first. Do not assume extracted text is complete without checking it against the page.",
      },
      {
        question: "What does PDF Metadata Remover clear, and what does it miss?",
        answer:
          "It clears the standard properties, title, author, subject, keywords, creator, and producer, then re-saves the file. It does not explicitly remove extended XMP packets that some authoring tools embed. After cleaning, open the result in PDF Metadata Viewer and confirm the fields are empty before sharing.",
      },
    ],
  },
  "Repair & Compare": {
    description:
      "Re-save a damaged PDF that still loads so its structure is rebuilt, and compare two PDFs by page count, page size, rotation, title, author, and byte identity. Both run in your browser.",
    intro:
      "When a PDF will not open cleanly, or you need to know whether two copies really match, these two tools work on the file structure in your browser. Repair loads and re-saves a document, rebuilding its structure. Compare checks structural differences between two files. Neither reads or rewrites the words on the page.",
    faqs: [
      {
        question: "What types of PDF damage can be repaired here?",
        answer:
          "Only damage the parser can still load through. Repair PDF loads the document and re-saves it, which rebuilds the file structure and can fix files that fail over a damaged trailer or inconsistent internal references. If the file is too damaged to load, is truncated so content is missing, or is not a PDF at all, repair reports that it could not repair the file. It cannot reconstruct missing pages.",
      },
      {
        question: "How does PDF Compare work?",
        answer:
          "It compares structure, not appearance. For each pair of pages it checks page size and rotation, and for the document it checks page count, title, author, and whether the two files are byte-for-byte identical. It does not render pages or highlight changed text, so an edited sentence on a page of the same size and rotation will not show up as a difference.",
      },
      {
        question: "Can I compare PDFs with different page counts?",
        answer:
          "Yes. The page count difference is reported, and the pages both documents share are compared by position, page 1 against page 1 and so on, for size and rotation. Pages beyond the shorter document are not compared individually beyond that count difference.",
      },
      {
        question: "Will a repaired PDF be identical to the original?",
        answer:
          "Not necessarily, and identity is not the goal. The repaired file is a fresh re-save of whatever content could be loaded, downloaded with -repaired added to the name, and the tool reports its page count. Check that the repaired file opens and that its page count matches what you expect, and keep the damaged original until you have verified it.",
      },
    ],
  },
};

// ── Metadata ──────────────────────────────────────────────────────────────────

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const cat = fromSlug(slug);
  if (!cat) return {};
  const m = CAT_META[cat];
  const catTools = pdfToolsByCategory(cat);

  return localizeMetadata(locale, `pdf-tools/category/${slug}`, {
    title: `PDF ${cat} Tools Online | BeYourTools`,
    description: m.description,
    keywords: catTools
      .map((t) => t.name)
      .concat(["PDF tools", cat, "free online", "browser-based"])
      .join(", "),
    alternates: { canonical: `${SITE.url}/pdf-tools/category/${slug}` },
    robots: { index: true, follow: true },
    openGraph: {
      type: "website",
      url: `${SITE.url}/pdf-tools/category/${slug}`,
      title: `PDF ${cat} Tools | BeYourTools`,
      description: m.description,
      images: [{ url: `${SITE.url}/og-default.png`, width: 1200, height: 630, alt: `PDF ${cat} Tools` }],
    },
    twitter: {
      card: "summary_large_image",
      title: `PDF ${cat} Tools | BeYourTools`,
      description: m.description,
      site: "@beyourtools",
      images: [`${SITE.url}/og-default.png`],
    },
  });
}

// ── Page ──────────────────────────────────────────────────────────────────────

export default async function PdfCategoryPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const cat = fromSlug(slug);
  if (!cat) notFound();

  const catTools = pdfToolsByCategory(cat);
  const catIdx = pdfToolCategories.indexOf(cat);
  const c = COLORS[catIdx % COLORS.length];
  const m = CAT_META[cat];
  const pageUrl = canonical(`/pdf-tools/category/${slug}`);
  const siblings = pdfToolCategories.filter((p) => p !== cat);

  const schemas = [
    breadcrumbSchema([
      { name: "BeYourTools", url: SITE.url },
      { name: "PDF Tools", url: canonical("/pdf-tools") },
      { name: cat, url: pageUrl },
    ]),
    softwareApplicationSchema({
      name: `BeYourTools PDF ${cat} Tools`,
      description: m.description,
      url: pageUrl,
      category: "UtilitiesApplication",
    }),
    itemListSchema(
      catTools.map((t) => ({
        name: t.name,
        url: canonical(pdfToolHref(t.slug)),
        description: t.description,
      }))
    ),
    faqSchema(m.faqs),
  ];

  return (
    <>
      <JsonLd data={schemas} />
      <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-12">

        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-4">
          <ol className="flex flex-wrap items-center gap-1.5 text-xs" style={{ color: "var(--text-subtle)" }}>
            <li><Link href="/" className="focus-ring rounded hover:underline" style={{ color: "var(--text-muted)" }}>BeYourTools</Link></li>
            <li aria-hidden="true">/</li>
            <li><Link href="/pdf-tools" className="focus-ring rounded hover:underline" style={{ color: "var(--text-muted)" }}>PDF Tools</Link></li>
            <li aria-hidden="true">/</li>
            <li style={{ color: "var(--text-secondary)" }} aria-current="page">{cat}</li>
          </ol>
        </nav>

        {/* Header */}
        <div className="mb-10">
          <div className="mb-3 flex items-center gap-3">
            <span
              className="flex h-11 w-11 items-center justify-center rounded-xl text-xl"
              style={{ backgroundColor: c.bg, border: `1px solid ${c.border}` }}
              aria-hidden="true"
            >
              {CAT_ICONS[cat]}
            </span>
            <p className="text-xs font-semibold uppercase tracking-wide" style={{ color: c.color }}>PDF Tools</p>
          </div>
          <h1 className="font-display text-3xl font-semibold sm:text-4xl" style={{ color: "var(--text-primary)" }}>
            PDF {cat}
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>{m.intro}</p>
          <div className="mt-5 flex flex-wrap gap-4 text-xs" style={{ color: "var(--text-subtle)" }}>
            {[
              `${catTools.length} tools`,
              `${catTools.filter((t) => t.engine !== "limited").length} run in your browser, no upload`,
              ...(catTools.some((t) => t.engine === "limited")
                ? [`${catTools.filter((t) => t.engine === "limited").length} explained, with free methods`]
                : []),
              "No sign-up",
            ].map((s) => (
              <span key={s} className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: c.color }} />
                {s}
              </span>
            ))}
          </div>
        </div>

        {/* Tool grid */}
        <section aria-labelledby="tools-heading">
          <h2 id="tools-heading" className="mb-4 font-display text-base font-semibold" style={{ color: "var(--text-primary)" }}>
            All PDF {cat} Tools
          </h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {catTools.map((tool) => (
              <Link
                key={tool.slug}
                href={pdfToolHref(tool.slug)}
                className="focus-ring group flex flex-col justify-between rounded-lg border p-4 transition hover-card"
                style={{ borderColor: "var(--border)", backgroundColor: "var(--bg-surface)" }}
              >
                <div>
                  <div className="mb-2 flex items-center gap-2">
                    <span className="text-lg" aria-hidden="true">{tool.icon}</span>
                    <h3 className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>{tool.name}</h3>
                  </div>
                  <p className="text-xs leading-relaxed" style={{ color: "var(--text-muted)" }}>{tool.description}</p>
                </div>
                <span className="mt-3 text-xs font-medium opacity-0 transition group-hover:opacity-100" style={{ color: c.color }} aria-hidden="true">
                  Open tool →
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section className="mt-12" aria-labelledby="faq-heading">
          <h2 id="faq-heading" className="mb-4 font-display text-lg font-semibold" style={{ color: "var(--text-primary)" }}>
            {cat} PDF Frequently Asked Questions
          </h2>
          <div className="space-y-5">
            {m.faqs.map(({ question, answer }) => (
              <div key={question}>
                <p className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>{question}</p>
                <p className="mt-1 text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>{answer}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Other categories */}
        <section className="mt-12 border-t pt-8" style={{ borderColor: "var(--border)" }}>
          <h2 className="mb-4 text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--text-subtle)" }}>
            Other PDF Tool Categories
          </h2>
          <div className="flex flex-wrap gap-2">
            {siblings.map((sib) => (
              <Btn variant="pill" key={sib} href={`/pdf-tools/category/${toSlug(sib)}`}>
                <span aria-hidden="true">{CAT_ICONS[sib]}</span>
                {sib}
              </Btn>
            ))}
          </div>
          <div className="mt-4">
            <Link href="/pdf-tools" className="focus-ring text-xs font-medium hover:underline" style={{ color: "var(--accent-text)" }}>
              ← All PDF Tools
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
