import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Link } from "@/i18n/navigation";
import { getPdfTool, pdfTools, pdfToolsByCategory, pdfToolHref } from "@/lib/pdf-tools-config";
import PdfToolClient from "./PdfToolClient";
import Btn from "@/components/Btn";
import JsonLd from "@/components/JsonLd";
import { breadcrumbSchema, webAppSchema, faqSchema, SITE, canonical } from "@/lib/seo";
import { routing } from "@/i18n/routing";
import { setRequestLocale } from "next-intl/server";
import { getTranslatedToolContent, localeCanonical, hreflangAlternates } from "@/lib/i18n-content";

interface Props {
  params: Promise<{ tool: string; locale: string }>;
}

export async function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    pdfTools.map((t) => ({ locale, tool: t.slug }))
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { tool, locale } = await params;
  const def = getPdfTool(tool);
  if (!def) return { title: "Not Found" };
  const tc = await getTranslatedToolContent(locale, `pdf:${def.slug}`);
  // jpg-to-pdf / png-to-pdf canonicalize to their image-converter pair pages
  // (see PDF_TOOL_CANONICAL_OVERRIDES in lib/pdf-tools-config.ts).
  const path = pdfToolHref(def.slug);
  const url = localeCanonical(locale, path);
  const title = tc?.title ?? `${def.name} - Free Online PDF Tool | BeYourTools`;
  const description = tc?.description ?? (def.engine === "limited"
    ? `${def.description} This page does not convert your file.`
    : `${def.description} Free, browser-based, no file upload required.`);
  const image = `${SITE.url}/og-default.png`;
  return {
    title,
    description,
    alternates: { canonical: url, languages: hreflangAlternates(locale, path) },
    keywords: `${def.name}, free online ${def.name.toLowerCase()}, pdf tool, browser pdf editor, client side pdf`,
    robots: { index: true, follow: true },
    openGraph: {
      type: "website",
      url,
      title,
      description,
      siteName: SITE.name,
      images: [{ url: image, width: 1200, height: 630, alt: `${def.name} - BeYourTools` }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      site: SITE.twitter,
      images: [image],
    },
  };
}

export default async function Page({ params }: Props) {
  const { tool, locale } = await params;
  setRequestLocale(locale);
  const def = getPdfTool(tool);
  if (!def) notFound();
  const tc = await getTranslatedToolContent(locale, `pdf:${def.slug}`);
  const toolName = tc?.name ?? def.name;
  const toolDescription = tc?.description ?? def.description;
  const toolInputLabel = tc?.inputLabel ?? def.inputLabel;

  const categoryTools = pdfToolsByCategory(def.category);
  const selfIndex = categoryTools.findIndex((t) => t.slug === def.slug);
  const related = [...categoryTools.slice(selfIndex + 1), ...categoryTools.slice(0, selfIndex)].slice(0, 8);
  const categorySlug = def.category.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

  const url = localeCanonical(locale, pdfToolHref(def.slug));

  const faqs = [
    {
      question: `How does the ${toolName} tool work?`,
      answer: def.engine === "limited"
        ? `${toolName} does not run in your browser. This page explains why the job needs processing a browser page cannot run reliably, and links to the free methods that can do it.`
        : `Select or drop your ${toolInputLabel.toLowerCase()} into the tool. Processing takes place directly inside your browser using client-side JavaScript, and the result is shown on this page for download or copying, depending on the tool.`,
    },
    {
      question: "Are my files uploaded to any server?",
      answer: def.engine === "limited"
        ? "Not by this page, because this page does not process your file at all. The free methods linked above run elsewhere, and some of them upload your file to their own servers, so check their terms before using them with private documents. Desktop methods such as LibreOffice work offline."
        : "No. Processing happens locally in your browser memory, and your documents never leave your device. The page does load its JavaScript libraries, so it needs a connection to open, but your file itself is not sent anywhere.",
    },
    {
      question: `Is ${toolName} free?`,
      answer: def.engine === "limited"
        ? "This page is free and needs no account. The external methods it links to have their own free tiers and limits, which can change, so check the current limits on the method you choose."
        : "Yes. There is no account registration, no paywall, and no watermark added to your output. There is also no page or file size cap set by the tool, but very large files are limited by your device memory because everything runs in the browser.",
    },
    {
      question: "Can I use this tool on my phone or tablet?",
      answer: def.engine === "limited"
        ? "You can read this page on any modern mobile or desktop browser. Whether a linked external method works well on a phone depends on that service."
        : "The page is responsive and runs in modern mobile and desktop browsers. Large files may exceed a phone or tablet browser memory limit sooner than on a desktop, so split very large jobs if a conversion fails.",
    },
    ...(def.faqs ?? []),
    {
      question: `Does using ${def.name} change my original file or its formatting?`,
      answer: def.engine === "limited"
        ? "This page never receives your file, so your original is untouched. The external method you choose produces a new file, and its formatting can shift, so proofread it against the original."
        : "Your original file is never changed; the tool produces a new result. How much formatting carries over depends on the tool: page-copying tools such as merge and split keep pages as they are, while conversions to images or plain text deliberately drop layout, and image conversions re-encode at the quality stated above. Check the result before relying on it.",
    },
    {
      question: "Is there any document page or file size limit?",
      answer: def.engine === "limited"
        ? "This page sets no limit because it does not process your file. The external methods linked above set their own free limits, so check the current limit on the method you choose."
        : "The tool sets no hard page or file size cap. Because processing runs in your browser, the practical limit is your device memory, and very large files may fail or take a long time, especially on a phone. Split a very large job into smaller pieces if that happens.",
    },
    ...(def.slug.includes("metadata")
      ? [
          {
            question: `Why is PDF metadata important to check or remove?`,
            answer:
              "PDF metadata often holds hidden details like author names, computer file paths, software versions, and edit dates. Viewing or stripping this information before sharing prevents accidental data leaks and protects your personal privacy.",
          },
          {
            question: `What hidden properties can PDF documents store?`,
            answer:
              "PDF files can store standard properties like titles and keywords, plus extended XMP packets with software build numbers and editing timestamps. Inspecting or clearing these fields keeps your shared files clean and safe.",
          },
        ]
      : []),
  ];

  const schemas = [
    breadcrumbSchema([
      { name: "BeYourTools", url: SITE.url },
      { name: "PDF Tools",   url: canonical("/pdf-tools") },
      { name: def.category,  url: canonical(`/pdf-tools/category/${categorySlug}`) },
      { name: toolName,      url },
    ]),
    ...(def.engine === "limited"
      ? []
      : [webAppSchema({
          name: toolName,
          description: toolDescription,
          url,
        })]),
    faqSchema(faqs),
  ];

  return (
    <>
      <JsonLd data={schemas} />
      <div className="mx-auto w-full max-w-4xl px-4 py-8 sm:px-6 sm:py-12">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-5 flex items-center gap-1.5 text-xs" style={{ color: "var(--text-subtle)" }}>
          <Link href="/" className="focus-ring rounded hover:underline" style={{ color: "var(--text-muted)" }}>BeYourTools</Link>
          <span>/</span>
          <Link href="/pdf-tools" className="focus-ring rounded hover:underline" style={{ color: "var(--text-muted)" }}>PDF Tools</Link>
          <span>/</span>
          <Link href={`/pdf-tools/category/${categorySlug}`} className="focus-ring rounded hover:underline" style={{ color: "var(--text-muted)" }}>{def.category}</Link>
          <span>/</span>
          <span style={{ color: "var(--text-secondary)" }}>{toolName}</span>
        </nav>

        {/* Header */}
        <div className="mb-8">
          <div className="mb-2 flex items-center gap-2">
            <span className="text-2xl" aria-hidden="true">{def.icon}</span>
            <h1 className="font-display text-2xl font-semibold sm:text-3xl" style={{ color: "var(--text-primary)" }}>{toolName}</h1>
          </div>
          <p className="text-sm" style={{ color: "var(--text-muted)" }}>{toolDescription}</p>
        </div>

        {/* Tool UI */}
        <PdfToolClient slug={def.slug} />

        {/* Privacy Note */}
        <p className="mt-4 text-[11px]" style={{ color: "var(--text-subtle)" }}>
          {def.engine === "limited"
            ? "🔒 This page does not process or upload your file. External methods linked above run elsewhere and may upload it, so check their terms first."
            : "🔒 Client-side security: Your files remain in your browser memory and are never uploaded to any remote server."}
        </p>

        {/* How to use */}
        <section className="mt-10 space-y-3" aria-labelledby="howto-heading">
          <h2 id="howto-heading" className="font-display text-lg font-semibold" style={{ color: "var(--text-primary)" }}>
            How to use {def.name}
          </h2>
          <ol className="space-y-2 text-sm" style={{ color: "var(--text-muted)" }}>
            {(def.engine === "limited"
              ? [
                  "Read why this conversion cannot run reliably in a browser page. This page does not accept or convert your file.",
                  "Choose one of the free methods linked above, and check its current limits and whether it uploads your file.",
                  "Run the conversion there, then proofread the result against your original before relying on it.",
                ]
              : def.slug === "html-to-pdf"
                ? [
                    "Paste your HTML into the editor above. There is no file upload on this page, so copy the contents of an .html file if that is what you have.",
                    "Click the convert button and let the in-browser renderer build the A4 PDF.",
                    "Download document.pdf and check it, because complex CSS may render incompletely.",
                  ]
                : [
                    `Select or drag-and-drop your ${def.inputLabel} into the workspace above. The file stays on your device.`,
                    "Set any options the tool offers, then run it. Processing happens in your browser memory.",
                    "Download the result and check it against your original before you rely on it.",
                  ]
            ).map((step, i) => (
              <li key={step.slice(0, 40)} className="flex gap-2">
                <span className="shrink-0 font-semibold" style={{ color: "var(--accent-text)" }}>{i + 1}.</span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </section>

        {/* Accuracy First guide sections (per-tool, verified copy) */}
        {def.guide?.map((section) => (
          <section key={section.heading} className="mt-10 space-y-3">
            <h2 className="font-display text-lg font-semibold" style={{ color: "var(--text-primary)" }}>
              {section.heading}
            </h2>
            {section.paragraphs.map((para) => (
              <p key={para.slice(0, 40)} className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
                {para}
              </p>
            ))}
            {section.bullets && (
              <ul className="list-disc space-y-1.5 pl-5 text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
                {section.bullets.map((b) => (
                  <li key={b.slice(0, 40)}>{b}</li>
                ))}
              </ul>
            )}
            {section.links && (
              <div className="flex flex-wrap gap-2 pt-1">
                {section.links.map((l) => (
                  <Btn key={l.href} variant="pill" href={l.href}>
                    {l.label}
                  </Btn>
                ))}
              </div>
            )}
          </section>
        ))}

        {def.slug.includes("metadata") && (
          <section className="mt-10 space-y-3 rounded-xl border p-5 sm:p-6" style={{ borderColor: "var(--border)", backgroundColor: "var(--bg-surface)" }}>
            <h2 className="font-display text-lg font-semibold" style={{ color: "var(--text-primary)" }}>
              {def.name} Document Privacy Tips
            </h2>
            <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
              Before sharing PDFs with clients, government agencies, or public audiences, check for hidden data.
              Everyday word processors often save internal usernames, editing times, and company file paths into document properties.
              Reviewing or clearing this data protects your privacy and keeps your shared files clean and safe.
            </p>
          </section>
        )}

        {/* PDF Architecture & Privacy Standards */}
        <section className="mt-10 space-y-4 rounded-xl border p-5 sm:p-6" style={{ borderColor: "var(--border)", backgroundColor: "var(--bg-surface)" }}>
          <h2 className="font-display text-lg font-semibold" style={{ color: "var(--text-primary)" }}>
            {def.name} Security &amp; Architecture
          </h2>
          <p className="text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>
            {def.engine === "limited" ? (
              <>
                Many online converters for this job upload your file to their servers, because the conversion needs processing a browser page cannot run reliably.
                This <strong style={{ color: "var(--text-primary)" }}>{def.name}</strong> page does not process or upload your file at all. It explains the limit and links to free methods,
                so you can choose one whose handling of your file you accept, or use an offline desktop method where one is listed.
              </>
            ) : (
              <>
                Many online PDF tools upload your private files to cloud servers. The <strong style={{ color: "var(--text-primary)" }}>{def.name}</strong> tool
                instead reads and processes your file in local browser memory, so the file itself never leaves your device. The page still loads its JavaScript
                libraries over the internet, and processing time depends on the file and your device rather than on a server queue.
              </>
            )}
          </p>
          <div className="grid gap-4 sm:grid-cols-2 text-xs leading-relaxed" style={{ color: "var(--text-muted)" }}>
            <div className="rounded-lg border p-4" style={{ borderColor: "var(--border)", backgroundColor: "var(--bg-elevated)" }}>
              <h3 className="font-semibold text-sm mb-1" style={{ color: "var(--text-primary)" }}>Check the output</h3>
              <p>
                {def.engine === "limited"
                  ? "No converter rebuilds a document perfectly. Proofread the result against your original, especially tables, fonts, and page breaks, and keep the original until you are satisfied."
                  : "Your original file is never changed. Open the result and check it against the original before relying on it, because each tool has the limits described in its questions above."}
              </p>
            </div>
            <div className="rounded-lg border p-4" style={{ borderColor: "var(--border)", backgroundColor: "var(--bg-elevated)" }}>
              <h3 className="font-semibold text-sm mb-1" style={{ color: "var(--text-primary)" }}>Private by design</h3>
              <p>
                {def.engine === "limited"
                  ? "Nothing you do on this page sends your document anywhere. If a linked method uploads files and your document is private, prefer an offline desktop method."
                  : "Because your file does not travel across the internet, there is no upload wait and no server copy of your document. Very large files are limited by your device memory."}
              </p>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="mt-10 space-y-3" aria-labelledby="faq-heading">
          <h2 id="faq-heading" className="font-display text-lg font-semibold" style={{ color: "var(--text-primary)" }}>
            {def.name} Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {faqs.map(({ question, answer }) => (
              <div key={question}>
                <p className="text-sm font-semibold" style={{ color: "var(--text-primary)" }}>{question}</p>
                <p className="mt-1 text-sm leading-relaxed" style={{ color: "var(--text-muted)" }}>{answer}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Related */}
        {related.length > 0 && (
          <div className="mt-12 border-t pt-6" style={{ borderColor: "var(--border)" }}>
            <h2 className="mb-3 text-xs font-semibold uppercase tracking-wide" style={{ color: "var(--text-subtle)" }}>
              More {def.category} tools
            </h2>
            <div className="flex flex-wrap gap-2">
              {related.map((t) => (
                <Btn key={t.slug} variant="pill" href={pdfToolHref(t.slug)}>
                  <span aria-hidden="true">{t.icon}</span> {t.name}
                </Btn>
              ))}
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <Btn variant="ghost" size="sm" href={`/pdf-tools/category/${categorySlug}`}>
                ← All {def.category} tools
              </Btn>
              <Btn variant="ghost" size="sm" href="/pdf-tools">
                ← All PDF Tools
              </Btn>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
