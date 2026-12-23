export type PdfToolCategory =
  | "Convert"
  | "Edit & Organize"
  | "Security"
  | "Extract & Analyze"
  | "Repair & Compare";

export type PdfEngine =
  | "pdf-lib"   // pure-JS, fully client-side via pdf-lib
  | "canvas"    // pdf.js render → canvas (pdf→image)
  | "jspdf"     // jsPDF (image/html → pdf)
  | "limited";  // browser-limited (Word, Excel, PPT, OCR - show honest UI)

export interface PdfToolDef {
  slug: string;
  name: string;
  description: string;
  category: PdfToolCategory;
  engine: PdfEngine;
  /** Accept string for the primary file input */
  accept: string;
  /** Human label for the primary input */
  inputLabel: string;
  /** Icon emoji */
  icon: string;
  /** Optional per-tool FAQs, appended to the generic FAQ list and schema */
  faqs?: { question: string; answer: string }[];
  /**
   * Optional Accuracy First guide sections rendered on the tool page:
   * direct answer, how it works, formats and limits, worked detail.
   * Every claim must match actual tool behavior.
   */
  guide?: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
    links?: { label: string; href: string }[];
  }[];
}

export const pdfTools: PdfToolDef[] = [
  // ── Convert ────────────────────────────────────────────────────────────────
  {
    slug: "pdf-to-jpg",
    name: "PDF to JPG",
    description: "Convert every PDF page into a JPG image.",
    category: "Convert",
    engine: "canvas",
    accept: ".pdf,application/pdf",
    inputLabel: "PDF File",
    icon: "🖼",
    faqs: [
      { question: "Do I get one JPG per page?", answer: "Yes. Every page of your PDF is rendered as its own JPG, and each one downloads separately, named after the original file with a page number, so a 12 page PDF gives you 12 JPGs you can use individually. There is no ZIP download, so a long PDF means downloading each page image one at a time." },
      { question: "Can I convert only some pages to JPG?", answer: "The tool renders every page, but you download only the pages you need. Open the PDF, let it render, then download just the page JPGs you want and ignore the rest. Pages render at 1.5 times their PDF size, about 108 DPI, so an A4 page becomes roughly 892 x 1262 pixels, saved as JPEG at quality 92. There is no DPI or quality setting, which suits screen use and sharing rather than print." },
      { question: "Will the text in my PDF stay selectable in the JPG?", answer: "No. A JPG is a flat image, so text becomes pixels and is no longer selectable or searchable. If you need the text, keep the original PDF or use a text extraction tool instead." },
    ],
  },
  {
    slug: "jpg-to-pdf",
    name: "JPG to PDF",
    description: "Combine one or more JPG images into a single PDF.",
    category: "Convert",
    engine: "jspdf",
    accept: ".jpg,.jpeg,image/jpeg",
    inputLabel: "JPG Image(s)",
    icon: "📄",
    faqs: [
      { question: "How many pages will my PDF have?", answer: "One page per image. Drop in five JPGs and you get a five page PDF, ready to download as a single file. Pages follow the order your file picker or drop provides, and this tool has no reorder controls, so use Image to PDF if you need to rearrange pages before converting." },
      { question: "Can I mix JPG and PNG images in one PDF?", answer: "Not here: this tool accepts JPG and JPEG files only. To mix formats in one PDF, use the Image to PDF tool, which takes JPG, PNG, WebP, GIF, BMP, AVIF, and SVG images together in one batch." },
      { question: "Does converting JPG to PDF change the image quality?", answer: "Each JPG is decoded at full resolution and re-encoded as JPEG at quality 92 before it is placed on its own page, sized to the image at 96 DPI. That is visually close to the original for photos, but it is not a bit-exact copy of your file, so keep the original JPGs if exact bytes matter. Very large photos still make a large PDF." },
    ],
  },
  {
    slug: "pdf-to-png",
    name: "PDF to PNG",
    description: "Convert every PDF page into a PNG image.",
    category: "Convert",
    engine: "canvas",
    accept: ".pdf,application/pdf",
    inputLabel: "PDF File",
    icon: "🖼",
    faqs: [
      { question: "Should I choose PDF to PNG or PDF to JPG?", answer: "Choose PNG when you need crisp edges, screenshots, diagrams, or text pages, since the PNG encoding itself is lossless. Choose JPG for photographs, where it usually gives a much smaller file. Both tools render at the same fixed size, 1.5 times the PDF page size, about 108 DPI, so an A4 page becomes roughly 892 x 1262 pixels, and neither offers a DPI setting." },
      { question: "Do I get one PNG per page?", answer: "Yes. Every page is rendered as its own PNG and each downloads separately, named after the original file with a page number. There is no ZIP download. Pages render on a white background, so transparent areas in the PDF do not become transparent PNG pixels." },
      { question: "Will a PNG of a scanned page be searchable text?", answer: "No. Like JPG, PNG is a flat image, so scanned text becomes pixels. The image will look identical to the page, but the words are not selectable until the page goes through OCR." },
    ],
  },
  {
    slug: "png-to-pdf",
    name: "PNG to PDF",
    description: "Combine one or more PNG images into a single PDF.",
    category: "Convert",
    engine: "jspdf",
    accept: ".png,image/png",
    inputLabel: "PNG Image(s)",
    icon: "📄",
    faqs: [
      { question: "How many pages will my PDF have?", answer: "One page per image. Drop in five PNGs and you get a five page PDF, ready to download as a single file. Pages follow the order your file picker or drop provides, and this tool has no reorder controls, so use Image to PDF if you need to rearrange pages before converting." },
      { question: "Can I mix PNG and JPG images in one PDF?", answer: "Not here: this tool accepts PNG files only. To mix formats in one PDF, use the Image to PDF tool, which takes JPG, PNG, WebP, GIF, BMP, AVIF, and SVG images together in one batch." },
      { question: "Will my PNG images lose quality in the PDF?", answer: "Each PNG is decoded at full resolution and embedded as PNG, so transparency and crisp edges survive and no JPEG artefacts are added. It is still a re-encoded copy rather than the original file bytes. Very large screenshots still make a large PDF, so resize oversized images before converting if file size matters." },
    ],
  },
  {
    slug: "image-to-pdf",
    name: "Image to PDF",
    description: "Combine JPG, PNG, WebP, GIF, BMP, AVIF, and SVG images into one PDF. Mix Mix JPG, PNG, WebP, GIF, BMP, AVIF, and SVG files in a single batch, reorder them, and choose fit-to-image, A4, or Letter pages.",
    category: "Convert",
    engine: "jspdf",
    accept: ".jpg,.jpeg,.png,.webp,.gif,.bmp,.avif,.svg,image/jpeg,image/png,image/webp,image/gif,image/bmp,image/avif,image/svg+xml",
    inputLabel: "Image File(s)",
    icon: "🖼",
    faqs: [
      { question: "Which image formats can I turn into a PDF here?", answer: "JPG, PNG, WebP, GIF, BMP, AVIF, and SVG, mixed together in one batch. The tool uses your browser's own image decoder, so a format works exactly when your browser can display it: AVIF and SVG support varies a little between browsers. HEIC and HEIF photos from iPhones and TIFF files have no browser decoder, so they are reported as skipped instead of failing the whole batch. Convert those to JPG first, then add them here." },
      { question: "Can I mix different image formats in one PDF?", answer: "Yes, that is the point of this tool. Drop JPG photos, PNG screenshots, and WebP downloads together, set the order with the up and down move buttons, and download one PDF with one page per image. The separate JPG to PDF and PNG to PDF tools accept one format only." },
      { question: "What page size does the PDF use?", answer: "Your choice. Fit to image makes each page exactly the size of its image, which suits photos and screenshots. A4 and Letter put every image on a standard page, scaled to fit and centred, which suits printing and documents. Orientation can follow each image automatically or stay portrait or landscape, and margins can be none, small (10 mm), or large (20 mm)." },
      { question: "Will my images lose quality in the PDF?", answer: "Images are embedded at full resolution, never resized down. PNG, GIF, and SVG images are embedded as PNG so transparency and crisp edges survive. JPG, WebP, BMP, and AVIF images are embedded as high-quality JPEG (quality 92), which is visually identical for photos and keeps the PDF far smaller than embedding raw pixels. If you need a bit-exact copy of a JPG, keep the original file alongside the PDF." },
      { question: "What happens to an animated GIF or a transparent PNG?", answer: "An animated GIF contributes its first frame, because a PDF page is a still image. A transparent PNG keeps its transparency in the PDF, so it shows whatever is behind it in your PDF viewer, usually white. Transparent WebP images are flattened onto white, because they are embedded as JPEG." },
      { question: "Are my images uploaded to a server?", answer: "No. Decoding, page layout, and PDF building all happen in your browser memory with the jsPDF library. Your images never leave your device, which makes the tool safe for ID scans, receipts, and other private documents." },
    ],
    guide: [
      {
        heading: "Convert any image to PDF, mixed formats included",
        paragraphs: [
          "Image to PDF turns a batch of images into a single PDF document, one image per page, entirely inside your browser. Unlike the JPG to PDF and PNG to PDF tools, which each accept one format only, this tool takes JPG, PNG, WebP, GIF, BMP, AVIF, and SVG files together in one batch. That matches how real folders look: phone photos next to screenshots next to downloaded WebP images, all ending up in one document in the order you choose.",
          "Nothing is uploaded. Your browser decodes each image, lays out the pages, and builds the PDF in local memory with the jsPDF library, so ID scans, receipts, signed forms, and other private images never leave your device.",
        ],
      },
      {
        heading: "How it works",
        paragraphs: [
          "Drop your images into the tool, or click to browse. You can add more files in further batches; every file appears in a numbered list with a thumbnail. Use the up and down buttons to set the page order and the cross button to remove a file, then choose a page size and margin and click Convert. One progress bar tracks the whole job from 0 to 100 percent, however many files you added, and the finished PDF downloads as images-to-pdf.pdf.",
        ],
        bullets: [
          "One page per image, in the exact order of your list.",
          "Fit to image with no margin: each page is sized to its image at 96 dpi, so a 1200 x 800 photo becomes a 317.5 x 211.7 mm landscape page with no cropping and no white borders. Choosing a margin adds that margin around the image and enlarges the page by twice the margin in each direction.",
          "A4 or Letter: every image is scaled to fit a standard page and centred, with automatic orientation per image or fixed portrait or landscape.",
          "Margins: none, small (10 mm), or large (20 mm), applied on every page.",
          "Phone photos keep their correct orientation: EXIF rotation is applied during decoding, so portrait photos do not end up sideways.",
        ],
      },
      {
        heading: "Formats, quality, and honest limits",
        paragraphs: [
          "The tool uses your browser's own image decoder, so a format works exactly when your browser can display it. JPG, PNG, WebP, GIF, and BMP decode in every modern browser. AVIF support depends on the browser and its version, so test one file first if AVIF matters to you. SVG files render at their declared size; an SVG with no width or height in its markup may come out small, so export it at a large size first if that happens.",
          "Images are embedded at full resolution and are never resized down. PNG, GIF, and SVG images are embedded as PNG, which keeps transparency and crisp text edges. JPG, WebP, BMP, and AVIF images are embedded as high-quality JPEG at quality 92, visually identical for photographs and far smaller than embedding raw pixels. A transparent WebP is flattened onto white, because JPEG has no transparency. An animated GIF contributes its first frame only, because a PDF page is a still image.",
          "HEIC and HEIF photos, the default format on iPhones, cannot be decoded by any browser, and neither can TIFF, PSD, or camera RAW files. Those files are named in a skipped-files message instead of failing the whole batch. Convert them to JPG first, then add them here. Very large batches are limited by your device memory rather than by an upload cap, because every image is decoded at full resolution in the browser. If a very large batch fails or the tab runs out of memory, split it into smaller PDFs and join them with Merge PDF.",
        ],
        links: [
          { label: "JPG to PDF", href: "/image-converter/jpg-to-pdf" },
          { label: "PNG to PDF", href: "/image-converter/png-to-pdf" },
          { label: "Merge PDF", href: "/pdf-tools/merge-pdf" },
          { label: "PDF to JPG", href: "/pdf-tools/pdf-to-jpg" },
          { label: "Image Compressor", href: "/image-compressor" },
        ],
      },
      {
        heading: "Worked example: receipts into one document",
        paragraphs: [
          "Say you have six expense receipts: four JPG photos from your phone at 3024 x 4032 pixels, one PNG screenshot of a booking confirmation, and one WebP download from a hotel site. Drop all six in, order them by date with the move buttons, choose A4 with small margins and automatic orientation, and convert. The four portrait photos each fill an A4 portrait page, the screenshot and the WebP scale to fit their pages, and you download one six-page PDF ready to attach to an expense claim. Choose Fit to image instead and each page matches its source exactly, which keeps small screenshots readable at their native size but gives a document whose pages all differ in size. For printing or submitting, A4 is the safer choice; for archiving photos, Fit to image preserves the most.",
        ],
      },
    ],
  },
  {
    slug: "pdf-to-word",
    name: "PDF to Word",
    description: "Converting a PDF to an editable Word document needs server-side layout reconstruction. Learn the free methods that work.",
    category: "Convert",
    engine: "limited",
    accept: ".pdf,application/pdf",
    inputLabel: "PDF File",
    icon: "📝",
    faqs: [
      { question: "Can I convert a PDF to Word on this page?", answer: "No. This page does not convert files. Turning a PDF into an editable Word document means rebuilding paragraphs, tables, and fonts from fixed positions on the page, and that layout reconstruction needs server-side processing a browser page cannot run reliably. Use one of the free tools linked on this page instead: Adobe Acrobat Online or Smallpdf. Our guide How to Convert PDF to Word (and Word to PDF) for Free walks through each method, including what to do with a scanned PDF." },
      { question: "Which free method should I try first?", answer: "Try Adobe Acrobat Online first. It runs in your browser with no install and handles text PDFs well, and the link is on this page. Smallpdf is the second free option linked here and works the same way in a browser. Both have free limits, so check the current limits before uploading a large file, and keep the original PDF until you have proofread the Word file, because no converter rebuilds a layout perfectly." },
      { question: "What can I do on this site if I only need the words?", answer: "Use our PDF to Text tool to pull the plain text out of the PDF, or PDF to JSON to get the text with the document structure. Both run entirely in your browser with no upload, and both are enough when you need to quote, search, or paste the words and the formatting does not matter. If the PDF is a scan with no text layer, extract nothing here first: run OCR through a method that includes it, as explained in our guide How to Convert PDF to Word (and Word to PDF) for Free." },
    ],
  },
  {
    slug: "word-to-pdf",
    name: "Word to PDF",
    description: "Converting Word to PDF needs OS-level document rendering. Learn the free methods that work.",
    category: "Convert",
    engine: "limited",
    accept: ".doc,.docx,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    inputLabel: "Word Document",
    icon: "📄",
    faqs: [
      { question: "Can I convert a Word file to PDF on this page?", answer: "No. This page does not convert files. Turning a Word document into a PDF means rendering it exactly as it would print, with fonts, page breaks, and layout resolved, and that needs OS-level document rendering a browser page cannot do reliably. Use one of the free methods linked on this page instead: LibreOffice, which is free for desktop, or Microsoft Word with File, then Export." },
      { question: "Which free method keeps my formatting?", answer: "LibreOffice Writer is the most faithful free option: open the .docx file, check the print preview and page breaks, then choose File, then Export as PDF. It runs entirely offline and keeps most formatting. Microsoft Word itself is exact if you have it. Either way, check the preview before downloading, because page breaks and fonts are the usual things that shift." },
      { question: "Do I need Microsoft Word to convert to PDF?", answer: "No. LibreOffice Writer is free, runs offline on Windows, Mac, and Linux, and opens .docx files and exports them as PDF with no account and no upload. If your file is an old .doc, open it in LibreOffice or Word and save it as .docx first, because some converters only accept the newer format." },
    ],
  },
  {
    slug: "pdf-to-excel",
    name: "PDF to Excel",
    description: "Extracting tables from a PDF needs layout analysis that browsers cannot run. Learn the free methods that work.",
    category: "Convert",
    engine: "limited",
    accept: ".pdf,application/pdf",
    inputLabel: "PDF File",
    icon: "📊",
    faqs: [
      { question: "Can I extract tables from a PDF here?", answer: "No. Pulling a table out of a PDF means detecting where each cell starts and ends, which needs layout analysis and a full server-side pipeline that cannot run in a browser. This page explains the limit and points to the free tools that do the job: Adobe Acrobat Online and iLovePDF both offer free PDF to Excel conversion. If you only need the words from the document, our PDF to Text tool extracts the plain text in your browser." },
      { question: "What is the best free way to turn a PDF table into a spreadsheet?", answer: "Upload the PDF to Adobe Acrobat Online or iLovePDF PDF to Excel, both free with limits, and download the .xlsx file. Check the result cell by cell: merged cells, multi-line cells, and tables split across pages are the usual failure points. For a table you already have as text, our PDF to CSV tool gives one row per page with a text excerpt, which is enough for a quick inventory but not a real table." },
      { question: "Why can a browser not do this when it can merge and split PDFs?", answer: "Merging and splitting copy whole pages, which a browser can do with a PDF library. Table extraction has to understand the layout: which lines are table borders, which words belong in which cell, and how a table continues across pages. That analysis needs a server-side pipeline with layout models, which is why every free PDF to Excel tool uploads the file." },
      { question: "What if my PDF is scanned?", answer: "A scanned PDF is a picture of a page with no text layer, so no converter can read its table until OCR runs first. Adobe Scan can turn a paper sheet into a searchable PDF, Google Drive can open a PDF with Google Docs and run OCR on it, and Excel can read a screenshot of a table with Data, then From Picture. Once the text exists, convert it with Excel Get Data From PDF, Adobe Acrobat Online, or iLovePDF, and proofread every flagged cell, because OCR can misread a 7 as a 1. Our blog guide on converting a PDF file to Excel tables walks through the OCR routes and the cleanup check step by step." },
      { question: "Can I convert only some pages of a long PDF?", answer: "Yes, cut the pages first, then convert only those. Use our Split PDF tool to extract the pages that hold the table into a smaller file, then upload just that file to the converter, so headers and tables from other pages never enter the sheet. In Excel, Get Data From PDF also lets you pick individual tables from the Navigator, so you can load Table002 and ignore the rest." },
      { question: "Why did my numbers come out as text after converting?", answer: "The converter copied the characters without marking the cell as a number, so SUM ignores them and returns 0. Select the column in Excel, use Data, then Text to Columns, then Finish, which re-parses the cells and turns them into real numbers. Then check the total against the total printed on the PDF: if they match, the rows are complete and the numbers are right." },
    ],
  },
  {
    slug: "excel-to-pdf",
    name: "Excel to PDF",
    description: "Converting Excel to PDF needs OS-level spreadsheet rendering. Learn the free methods that work.",
    category: "Convert",
    engine: "limited",
    accept: ".xls,.xlsx,application/vnd.ms-excel,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    inputLabel: "Excel File",
    icon: "📄",
    faqs: [
      { question: "Can I convert an Excel file to PDF here?", answer: "No. Turning a spreadsheet into a PDF means rendering it exactly as it would print, with column widths, page breaks, and formulas resolved, which needs a spreadsheet engine that browsers do not have. This page explains the limit and points to the free methods: Microsoft Excel with File, then Export, LibreOffice Calc with File, then Export as PDF, or Google Sheets with File, then Download, then PDF." },
      { question: "Which free method keeps my formatting?", answer: "LibreOffice Calc is the most faithful free option: open the .xlsx file, check the print preview and page breaks, then choose File, then Export as PDF. It runs entirely offline and keeps most formatting, including frozen panes and print areas. Google Sheets is free and works in a browser, but it can shift column widths and page breaks on complex sheets, so check the preview before downloading." },
      { question: "What if I only need the numbers, not a PDF?", answer: "Open the file in LibreOffice Calc or Google Sheets and save it as CSV, or copy the range you need into a new sheet. If the goal is sharing the data rather than the layout, CSV is smaller and opens everywhere. Our PDF to CSV tool works the other way round: it turns a PDF into a CSV file with one row per page." },
    ],
  },
  {
    slug: "pdf-to-powerpoint",
    name: "PDF to PowerPoint",
    description: "Turning a PDF into an editable PowerPoint deck needs layout reconstruction that browsers cannot run. Learn the free methods that work.",
    category: "Convert",
    engine: "limited",
    accept: ".pdf,application/pdf",
    inputLabel: "PDF File",
    icon: "📊",
    faqs: [
      { question: "Can I convert a PDF to PowerPoint here?", answer: "No. Turning a PDF into an editable deck means rebuilding each slide from the fixed positions on the page, including text boxes, images, and tables, which needs layout parsing that browsers cannot run reliably. This page explains the limit and points to the free methods: Adobe Acrobat Online PDF to PPT, or iLovePDF PDF to PowerPoint, both of which run the conversion on their servers." },
      { question: "Which free method keeps my slides looking right?", answer: "Adobe Acrobat Online is the most faithful free option for a text PDF: upload the file, convert it, and check every slide before presenting, because fonts and table layouts can shift when the original font is not installed. iLovePDF is a solid alternative with the same check-first advice. Either way, keep the original PDF until you have proofread the deck, because no converter rebuilds a slide perfectly." },
      { question: "What if I only need the words, not editable slides?", answer: "Use the PDF to Text tool on this site to pull the plain text out of the PDF, or PDF to JSON for the text with the document structure, both entirely in your browser. If you need the pages as pictures inside a deck, PDF to JPG or PDF to PNG turns each page into an image you can drop onto a slide, though the text in the image will not be editable." },
    ],
  },
  {
    slug: "powerpoint-to-pdf",
    name: "PowerPoint to PDF",
    description: "Converting a PowerPoint deck to PDF needs OS-level rendering. Learn the free methods that work.",
    category: "Convert",
    engine: "limited",
    accept: ".ppt,.pptx,application/vnd.ms-powerpoint,application/vnd.openxmlformats-officedocument.presentationml.presentation",
    inputLabel: "PowerPoint File",
    icon: "📄",
    faqs: [
      { question: "Can I convert a PowerPoint file to PDF here?", answer: "No. Turning a deck into a PDF means rendering it exactly as it would print, with fonts, slide sizes, and page breaks resolved, which needs a presentation engine that browsers do not have. This page explains the limit and points to the free methods: Microsoft PowerPoint with File, then Export, LibreOffice Impress with File, then Export as PDF, or Google Slides with File, then Download, then PDF." },
      { question: "Which free method keeps my formatting?", answer: "LibreOffice Impress is the most faithful free option: open the .pptx file, check the slides and the print preview, then choose File, then Export as PDF. It runs entirely offline and keeps most formatting, including custom slide sizes. Google Slides is free and works in a browser, but it can shift fonts and spacing on complex decks, so check the preview before downloading. PowerPoint itself is exact if you have it." },
      { question: "Do animations and transitions survive the conversion?", answer: "No. A PDF is a set of static pages, so animations, transitions, and embedded videos do not carry over in any converter. If the motion matters, export the deck as a video from PowerPoint instead, or keep the .pptx file for presenting and use the PDF only as a handout. Speaker notes export as a separate notes-pages layout in PowerPoint, not as part of the slides themselves." },
    ],
  },
  {
    slug: "pdf-to-html",
    name: "PDF to HTML",
    description: "Turn plain text stored literally in a PDF into a simple HTML page. PDFs with compressed page content may yield no text.",
    category: "Convert",
    engine: "pdf-lib",
    accept: ".pdf,application/pdf",
    inputLabel: "PDF File",
    icon: "🌐",
    faqs: [
      { question: "What does the HTML file look like?", answer: "A simple standalone page: the document title from the PDF metadata as the heading, a line saying how many pages the PDF has, and all the extracted text inside one preformatted block, in a Georgia serif font up to 800 pixels wide. There are no headings, images, links, or columns, because the tool only carries the plain text across, not the layout." },
      { question: "Will it keep the formatting, tables, or images from my PDF?", answer: "No. The output is the extracted text only, with no bold, headings, tables, or images. Multi-column pages can come out interleaved, with lines from the left and right columns mixed together. If you need the layout, convert to Word instead; if you need the words with their structure, try the PDF to JSON tool." },
      { question: "Why does the text block say no extractable text was found when my PDF clearly has words?", answer: "The extractor reads text stored literally in the file. Most PDFs from Word, Chrome, and LibreOffice compress their page content, which this simple scan cannot read, so the tool reports no extractable text even though the words are visible in a viewer. The title and page count still come through, because those are read from the document structure. For those files, use a full PDF parser such as pdftotext or a PDF.js based extractor, which decompresses the content first." },
    ],
  },
  {
    slug: "html-to-pdf",
    name: "HTML to PDF",
    description: "Convert an HTML snippet to a PDF document.",
    category: "Convert",
    engine: "jspdf",
    accept: ".html,.htm,text/html",
    inputLabel: "HTML File",
    icon: "📄",
    faqs: [
      { question: "What HTML can I convert?", answer: "Paste an HTML snippet into the editor, such as headings, paragraphs, lists, and tables, and the tool renders it in the page and saves it as an A4 PDF. The sample in the editor shows the format. This is a lightweight in-browser renderer, not a full print engine, so complex CSS, scripts, and external resources may render incompletely or not at all, and very heavy content can be cut short by a 5 second rendering timeout. Check the PDF before relying on it." },
      { question: "What page size does the PDF use?", answer: "A4, with 10 mm margins on every side and a layout width of 794 pixels, which is the width of an A4 page at 96 dots per inch. Long content flows onto extra pages automatically. If your HTML is designed for a wider screen, it is scaled to fit the 794-pixel width, so wide tables and images shrink to fit." },
      { question: "Can I upload an HTML file instead of pasting?", answer: "There is no file upload on this page. Open your .html file in a text editor, copy the contents, and paste them into the editor. The tool renders the pasted markup the same way, including style tags, and saves the result as document.pdf." },
    ],
  },
  {
    slug: "pdf-to-text",
    name: "PDF to Text",
    description: "Extract plain text stored literally in a PDF file. PDFs with compressed page content may yield no text.",
    category: "Convert",
    engine: "pdf-lib",
    accept: ".pdf,application/pdf",
    inputLabel: "PDF File",
    icon: "📃",
    faqs: [
      { question: "Will it work on a scanned PDF?", answer: "No. A scanned PDF is a set of page images with no text layer, so there is nothing to extract, and the tool reports that no extractable text was found. Scanned pages need OCR first: upload the scan to Google Drive and open it with Google Docs, which reads the words out of the image for free on short files." },
      { question: "Why does it say no extractable text was found when I can see words on the page?", answer: "The extractor reads plain text stored literally in the file. Most PDFs from Word, Chrome, and LibreOffice compress their page content, which this simple scan cannot read, so the tool reports no extractable text even though the words are visible in a viewer. For those files, use a full PDF parser such as pdftotext or a PDF.js based extractor, which decompresses the content first." },
      { question: "Does it keep the formatting, tables, or page order?", answer: "No. The result is plain text lines in the order they are stored in the file, with no bold, headings, columns, or tables. Multi-column pages can come out interleaved, with lines from the left and right columns mixed together. If you need the layout, convert to Word instead; if you need the structure as data, try the PDF to JSON tool." },
    ],
  },
  {
    slug: "pdf-to-json",
    name: "PDF to JSON",
    description: "Extract PDF metadata, page sizes, and any literally stored text into a JSON object. Compressed page content may yield no text.",
    category: "Convert",
    engine: "pdf-lib",
    accept: ".pdf,application/pdf",
    inputLabel: "PDF File",
    icon: "{ }",
    faqs: [
      { question: "What does the JSON contain?", answer: "One object with three parts: metadata (title, author, page count, and file size in bytes), a pages array with each page's number, width, height in points, and rotation, and the extracted text as a single string. The output is pretty printed with two-space indentation, ready to copy or download as a .json file." },
      { question: "Why does the text field say no extractable text was found when the metadata and pages are there?", answer: "The text comes from the same plain-text scan as the PDF to Text tool, and it fails on the same files: most PDFs from Word, Chrome, and LibreOffice compress their page content, which the scan cannot read, so the text field holds that no-extractable-text message instead of your words. The metadata and page sizes still come through, because those are read from the document structure, not from the page content." },
      { question: "Does it split the text by page?", answer: "No. The text is one string for the whole document, not one entry per page. The pages array tells you each page's size and rotation, but not its words. If you need per-page text, use the PDF to Text tool and split the result yourself, or use a PDF.js based extractor that returns text per page." },
    ],
  },
  {
    slug: "pdf-to-csv",
    name: "PDF to CSV",
    description: "Turn a PDF into a CSV file with one row per page, listing each page's size, rotation, and a rough text excerpt. Compressed page content may yield no text.",
    category: "Convert",
    engine: "pdf-lib",
    accept: ".pdf,application/pdf",
    inputLabel: "PDF File",
    icon: "📊",
    faqs: [
      { question: "Does this tool extract tables from my PDF?", answer: "No. The CSV has one row per page with the page number, width and height in points, rotation, and a text excerpt, so it is a page inventory with text, not a table extractor. If you need the numbers from a table, use the PDF to Text tool to get the plain text first, or a server-side table extractor such as Adobe Acrobat Online or iLovePDF PDF to Excel, which detect cell boundaries." },
      { question: "Is the text excerpt the actual text of that page?", answer: "Not always. The tool reads all the text out of the file first, then splits the lines evenly across the pages, so on a document where one page holds most of the words, the excerpts are assigned to the wrong pages. Treat the excerpt as a rough sample of the document, not as a per-page transcript. The page numbers, sizes, and rotations are exact, because those come from the document structure." },
      { question: "Why does the text column say no extractable text was found when I can see words on the page?", answer: "The extractor reads text stored literally in the file. Most PDFs from Word, Chrome, and LibreOffice compress their page content, which this simple scan cannot read, so the excerpt holds a no-extractable-text message, on the first row, even though the words are visible in a viewer. The page sizes and rotations still come through. For those files, use a full PDF parser such as pdftotext or a PDF.js based extractor, which decompresses the content first." },
    ],
  },

  // ── Edit & Organize ───────────────────────────────────────────────────────
  {
    slug: "merge-pdf",
    name: "Merge PDF",
    description: "Combine multiple PDF files into one document - pick individual pages per file, reorder files, and sort A-Z before merging.",
    category: "Edit & Organize",
    engine: "pdf-lib",
    accept: ".pdf,application/pdf",
    inputLabel: "PDF Files",
    icon: "🔀",
    faqs: [
      { question: "Can I merge only some pages from each PDF?", answer: "Yes. Expand a file to pick individual pages, include or exclude them, and merge just the pages you chose. A single file can even be merged on its own, which is a handy way to extract a page selection into a new document." },
      { question: "Does merging change the order of my files?", answer: "No, files merge in the order you arrange them, and you can reorder them before merging or sort them A to Z. Check the order in the list before you click merge, because the merged document keeps exactly that sequence." },
      { question: "Will merging reduce the quality of my PDFs?", answer: "No. Merging copies whole pages into a new document without re-encoding them, so text, images, and formatting come out exactly as they were. A merged file is larger because it contains more pages, not because anything was degraded." },
      { question: "Can I merge PDF and JPG files together?", answer: "Not in one step: this tool only takes PDF files. Convert the images to a PDF first with the Image to PDF tool, which mixes JPG, PNG, WebP, and other formats into one PDF with one page per image, then add that PDF to the merge list in the position you want. Our blog guide How to Merge PDF and JPG Files into One PDF walks through the full workflow, including the PNG version of the same trick." },
    ],
  },
  {
    slug: "split-pdf",
    name: "Split PDF",
    description: "Split a PDF into individual pages or custom ranges.",
    category: "Edit & Organize",
    engine: "pdf-lib",
    accept: ".pdf,application/pdf",
    inputLabel: "PDF File",
    icon: "✂️",
    faqs: [
      { question: "How do I split a PDF into specific page ranges?", answer: "Type ranges in the Page ranges box using the pattern 1-3, 5, 7-9: each comma-separated group becomes its own file. Leave the box blank and the tool splits every page into its own file instead. Out-of-range numbers are ignored, so 1-3 on a 2-page document simply gives you pages 1 and 2." },
      { question: "Can I split out just the middle pages of a PDF?", answer: "Yes. Enter only the pages you want, for example 4-6, and the tool returns just that section as a new PDF. The original file is never changed, so you can run several different splits from the same source document." },
      { question: "Do split pages keep their original quality?", answer: "Yes. Splitting copies whole pages into new documents without re-encoding them, so text, images, and formatting come out exactly as they were. If a split file looks smaller, that is because it contains fewer pages, not because anything was compressed." },
    ],
  },
  {
    slug: "pdf-editor",
    name: "PDF Editor",
    description: "View, annotate, and inspect a PDF in your browser.",
    category: "Edit & Organize",
    engine: "canvas",
    accept: ".pdf,application/pdf",
    inputLabel: "PDF File",
    icon: "✏️",
    faqs: [
      { question: "What does the PDF Editor actually do?", answer: "It renders every page of your PDF as a thumbnail in your browser, so you can inspect the whole document at a glance and click any page for a closer preview. The info bar shows the file name, page count, and file size. Your original file is never changed." },
      { question: "Can the PDF Editor change existing text in a PDF?", answer: "No. This editor is for viewing and inspecting, not for rewriting text that is already in the document. If you need to change the document itself, use the page tools instead: split, extract, delete, rotate, or watermark pages, or edit the source document and export a fresh PDF." },
      { question: "Is my PDF uploaded when I inspect it?", answer: "No. Pages are rendered in your browser with pdf.js and the file never leaves your device, which is why the editor is safe for confidential documents. If a file fails to load, check that it is a valid PDF and try again with the original file." },
    ],
  },
  {
    slug: "extract-pdf-pages",
    name: "Extract PDF Pages",
    description: "Pull specific pages out of a PDF into a new file.",
    category: "Edit & Organize",
    engine: "pdf-lib",
    accept: ".pdf,application/pdf",
    inputLabel: "PDF File",
    icon: "📤",
    faqs: [
      { question: "Do extracted pages stay in their original order?", answer: "Yes. Pages are copied in the order you list them, so listing pages 5, 2, and 9 gives you a new PDF in that order. If you want the original order, list the pages in increasing order." },
      { question: "Is the original PDF changed when I extract pages?", answer: "No. Extraction copies the chosen pages into a brand new file and leaves your original untouched, so you can extract several different selections from the same source document." },
      { question: "What happens if I list a page that does not exist?", answer: "Pages outside the document are ignored. If none of the pages you listed exist, the tool reports that instead of producing an empty file, so check the page count first if you get that message." },
    ],
  },
  {
    slug: "delete-pdf-pages",
    name: "Delete PDF Pages",
    description: "Remove specific pages from a PDF.",
    category: "Edit & Organize",
    engine: "pdf-lib",
    accept: ".pdf,application/pdf",
    inputLabel: "PDF File",
    icon: "🗑",
    faqs: [
      { question: "Can I delete all pages from a PDF?", answer: "No. The tool refuses to delete every page, because a PDF with no pages is not a usable document. Delete all but one page if you need a single page file, or extract the pages you want instead." },
      { question: "Does deleting pages shrink the file by the same amount each time?", answer: "Not necessarily. Each page contributes a different amount depending on its images and content, so deleting a photo heavy page saves far more than deleting a plain text page. The saving comes from the removed pages, not from any compression." },
      { question: "Is the original PDF changed when I delete pages?", answer: "No. Deleting produces a new file with the remaining pages, and your original stays exactly as it was, so you can always go back if you removed the wrong page." },
    ],
  },
  {
    slug: "rotate-pdf",
    name: "Rotate PDF",
    description: "Rotate individual pages or the whole PDF.",
    category: "Edit & Organize",
    engine: "pdf-lib",
    accept: ".pdf,application/pdf",
    inputLabel: "PDF File",
    icon: "🔄",
    faqs: [
      { question: "Can I rotate only some pages, not the whole PDF?", answer: "Yes. Choose the pages you want to rotate and leave the rest alone. If you list no pages, the rotation applies to every page in the document." },
      { question: "What rotation angles are available?", answer: "90, 180, and 270 degrees. The rotation adds to a page's existing rotation, so rotating a page that is already sideways by 90 degrees brings it upright rather than flipping it upside down." },
      { question: "Does rotating a PDF change its quality?", answer: "No. Rotation only changes each page's rotation setting in the document, it does not re-encode text or images, so the content comes out exactly as it was, just turned." },
    ],
  },
  {
    slug: "pdf-watermark",
    name: "PDF Watermark",
    description: "Add a text watermark to every page of a PDF.",
    category: "Edit & Organize",
    engine: "pdf-lib",
    accept: ".pdf,application/pdf",
    inputLabel: "PDF File",
    icon: "💧",
    faqs: [
      { question: "Where does the watermark appear on each page?", answer: "The text is drawn once per page, centred and rotated at 45 degrees, in grey Helvetica Bold. It sits on the page content itself, not as a removable annotation layer, so it travels with the file when you share it." },
      { question: "What opacity and size should I use?", answer: "The defaults are 25 percent opacity at size 48, which reads clearly without hiding the page. The tool lets you set opacity from 5 to 80 percent and size from 16 to 96. For a draft mark, keep opacity low; for a confidential stamp, go higher, but check that the underlying text stays readable." },
      { question: "Does watermarking change my original PDF?", answer: "No. Watermarking builds a new file, downloaded as your file name plus -watermarked, and leaves the original untouched. Keep the original: once a watermark is baked into the page content, removing it cleanly is difficult, which is the point of a watermark." },
    ],
  },
  {
    slug: "pdf-compressor",
    name: "PDF Compressor",
    description: "Reduce PDF file size by re-encoding embedded content.",
    category: "Edit & Organize",
    engine: "pdf-lib",
    accept: ".pdf,application/pdf",
    inputLabel: "PDF File",
    icon: "🗜",
    faqs: [
      { question: "How much can the PDF Compressor shrink my file?", answer: "It depends on what is inside the PDF. Scanned or image-heavy documents usually shrink the most, because re-serialising the file drops unused objects and tightens the structure. A short text-only PDF may barely shrink at all, and the tool will tell you so instead of pretending: it reports that the file is already optimally compressed when no further reduction is possible." },
      { question: "Will compressing my PDF lower its quality?", answer: "No. This compressor re-serialises the document structure rather than downsampling images or re-encoding pages, so fonts, images, and layout come out unchanged. Always compare the reported before and after sizes, and keep your original until you have checked the output." },
      { question: "Does compressing a PDF also remove its metadata?", answer: "Only if you turn on the strip-metadata option in the toolbar. Without it, document properties such as title and author stay in the file. For a dedicated cleanup, use the PDF Metadata Remover, which clears the standard properties (title, author, subject, keywords, creator, producer) and re-saves the file." },
    ],
  },

  // ── Security ───────────────────────────────────────────────────────────────
  {
    slug: "protect-pdf",
    name: "Protect PDF",
    description: "Add a password to prevent unauthorised access.",
    category: "Security",
    engine: "pdf-lib",
    accept: ".pdf,application/pdf",
    inputLabel: "PDF File",
    icon: "🔒",
    faqs: [
      { question: "What is the difference between the user password and the owner password?", answer: "The user password is required to open the PDF at all, and you must set it before dropping a file. The owner password is optional and controls editing and printing: if you leave it blank, it defaults to the same value as the user password. Set a different owner password when you want someone to read the file but not change it." },
      { question: "How strong is the protection on a protected PDF?", answer: "The tool encrypts with AES-256, the current standard for PDF encryption, and it also turns off modifying, copying, annotating, form filling, and document assembly, while allowing low resolution printing and accessibility access. Password protection still depends on the password itself: a short, guessable password can be brute forced, so use a long passphrase you do not reuse elsewhere." },
      { question: "Does protecting a PDF change my original file?", answer: "No. Protection builds a new file, downloaded as your file name plus -protected, and leaves the original untouched. Keep the original somewhere safe: if you lose the password, there is no recovery step, because the password is never sent to a server and no copy is kept." },
    ],
  },
  {
    slug: "unlock-pdf",
    name: "Unlock PDF",
    description: "Remove the owner password from a PDF (requires the password).",
    category: "Security",
    engine: "pdf-lib",
    accept: ".pdf,application/pdf",
    inputLabel: "Protected PDF",
    icon: "🔓",
    faqs: [
      { question: "Can the Unlock tool open a PDF if I have forgotten the password?", answer: "No. Unlocking requires the current password: enter it first, then drop the file, and the tool re-saves the document without encryption. If the password is wrong, the tool reports an incorrect password instead of producing a file. There is no password recovery here, because the file is processed in your browser and no password is ever stored." },
      { question: "What does the unlocked file look like afterwards?", answer: "It is the same document, re-saved without encryption, downloaded as your file name plus -unlocked. Text, images, and layout are unchanged, because unlocking re-saves the document rather than re-encoding its pages. The original protected file stays untouched, so you can keep it as the secure copy." },
      { question: "Why does unlocking fail on some protected PDFs?", answer: "Usually because the password is mistyped, or because the file uses a protection method this browser tool cannot load. Check for caps lock, try the owner password if you set a different one, and confirm the file opens in a desktop reader with the same password. If it opens there but not here, the file's encryption variant is the likely cause." },
    ],
  },

  // ── Extract & Analyze ─────────────────────────────────────────────────────
  {
    slug: "pdf-ocr",
    name: "PDF OCR",
    description: "Reading text from a scanned PDF needs OCR, which browsers cannot run reliably. Learn the free methods that work.",
    category: "Extract & Analyze",
    engine: "limited",
    accept: ".pdf,application/pdf",
    inputLabel: "Scanned PDF",
    icon: "🔍",
    faqs: [
      { question: "Can I run OCR on a scanned PDF here?", answer: "No. Reading text out of a page image needs a machine-learning model such as Tesseract, which is too large to run reliably inside a browser page. This page explains the limit and points to the free methods: Google Docs through Google Drive, which runs OCR free on short files, Adobe Acrobat Online OCR, or the PDFgear desktop app, which includes OCR free." },
      { question: "How do I tell if my PDF is a scan?", answer: "Open it and try to select a sentence with your cursor. If the text highlights and pastes cleanly, the PDF has a text layer and our PDF to Text tool can read it. If nothing highlights, or the whole page selects as one big image, it is a scan, and no text extractor will find words in it until OCR has read the page. Split a long scan into smaller pieces first, since free OCR routes have size caps." },
      { question: "What can I do with a scanned PDF on this site instead?", answer: "The page tools work on scans because they do not need the text layer: Merge PDF combines files, Split PDF cuts a scan into ranges, Rotate PDF fixes sideways pages, and PDF Compressor shrinks the file for email. Only the text tools are affected. PDF to Text, PDF to JSON, and PDF to CSV read text stored in the file, so they report no extractable text on a scan even though the words are visible in a viewer." },
    ],
  },
  {
    slug: "pdf-metadata-viewer",
    name: "PDF Metadata Viewer",
    description: "Inspect title, author, dates, and other metadata.",
    category: "Extract & Analyze",
    engine: "pdf-lib",
    accept: ".pdf,application/pdf",
    inputLabel: "PDF File",
    icon: "🔎",
    faqs: [
      { question: "Exactly which metadata does the PDF Metadata Viewer show?", answer: "It shows the standard document properties: title, author, subject, keywords, creator, and producer, plus the creation and modification dates, the page count, the file size, and the PDF version header. A blank field means that property was never set in the file, not that it was hidden." },
      { question: "Can I check a cleaned file with the viewer?", answer: "Yes, and you should. After running the PDF Metadata Remover, drop the cleaned file here and confirm the title, author, subject, keywords, creator, and producer fields are empty before you share it. If a field still shows a value, the source application may have written it as extended XMP data, which needs a re-export with metadata turned off." },
      { question: "Does the viewer change or upload my PDF?", answer: "No. The viewer reads the file in your browser and never uploads it, and it never modifies the original. That makes it safe for confidential documents: you can inspect what a file reveals about you without sending it anywhere." },
    ],
  },
  {
    slug: "pdf-metadata-remover",
    name: "PDF Metadata Remover",
    description: "Strip all metadata from a PDF before sharing.",
    category: "Extract & Analyze",
    engine: "pdf-lib",
    accept: ".pdf,application/pdf",
    inputLabel: "PDF File",
    icon: "🧹",
    faqs: [
      { question: "Exactly which metadata does the PDF Metadata Remover clear?", answer: "It clears the standard document properties: title, author, subject, keywords, creator, and producer, then re-saves the file. After downloading, open the cleaned file in the PDF Metadata Viewer to confirm the fields are empty before you share it." },
      { question: "Does it remove hidden XMP metadata too?", answer: "Not explicitly. The remover clears the standard properties listed above, but extended XMP packets are a separate layer that some authoring tools embed. If your document came from a professional publishing workflow, verify the output with the PDF Metadata Viewer and treat any remaining XMP as a reason to re-export from your authoring app with metadata off." },
      { question: "Photos have metadata too. How do I clean those?", answer: "Phone photos carry EXIF data, including GPS location, which is often more revealing than PDF metadata. Our guide to removing EXIF metadata from photos before sharing covers iPhone, Android, Windows, and Mac step by step, plus the browser re-save shortcut that drops EXIF when an image is re-encoded." },
    ],
  },

  // ── Repair & Compare ──────────────────────────────────────────────────────
  {
    slug: "pdf-repair",
    name: "PDF Repair",
    description: "Attempt to recover and re-save a damaged PDF.",
    category: "Repair & Compare",
    engine: "pdf-lib",
    accept: ".pdf,application/pdf",
    inputLabel: "Damaged PDF",
    icon: "🔧",
    faqs: [
      { question: "What does PDF Repair actually do?", answer: "It loads the document and re-saves it, then reports the page count of the repaired file, which downloads as your file name plus -repaired. Re-saving rebuilds the file structure, which fixes many files that fail to open because of a damaged trailer or inconsistent internal references. It does not reconstruct pages or content that are physically missing from the file." },
      { question: "When will repair fail?", answer: "When the file is too damaged for the parser to load at all, or when it is not a PDF in the first place. In that case the tool reports that it could not repair the file, and the original stays untouched. Your best next step is the original source: re-export from the application that made the PDF, or recover an earlier copy, because no re-save can invent missing pages." },
      { question: "Should I try repair before re-exporting?", answer: "Try repair first when the original source is gone, because it costs nothing and takes a minute. If the source still exists, re-exporting is the better first step, because a fresh export is a clean file rather than a salvage. Either way, keep the damaged original until the repaired file opens correctly and its page count matches what you expect." },
    ],
  },
  {
    slug: "pdf-compare",
    name: "PDF Compare",
    description: "Compare two PDFs by page count, page size, rotation, and metadata.",
    category: "Repair & Compare",
    engine: "pdf-lib",
    accept: ".pdf,application/pdf",
    inputLabel: "PDF Files",
    icon: "⚖️",
    faqs: [
      { question: "What exactly does PDF Compare check?", answer: "It checks the structural differences between two PDFs: page count, each page's size and rotation, and the title and author metadata, plus a byte-for-byte identity check. If nothing differs on those checks and the files are byte identical, the tool reports the documents as identical. It does not read the text on each page, so a changed sentence with the same page size will not show up here." },
      { question: "How do I tell which version of a document I have?", answer: "Compare the suspect file against a known good copy. A different page count is the fastest signal, followed by page size and rotation differences, which often reveal a re-export or a scanned replacement. Title and author differences are useful too, because a file re-saved by another application usually carries a different producer or author value." },
      { question: "Does comparing change either PDF?", answer: "No. Comparison only reads both files in your browser and reports the differences; neither original is modified or uploaded. That makes it safe for contracts and drafts where you need to confirm two copies match without sending them anywhere." },
    ],
  },
];

export function getPdfTool(slug: string): PdfToolDef | undefined {
  return pdfTools.find((t) => t.slug === slug);
}

/**
 * Canonical-parent decision (Accuracy First rollout, 2026-12-21):
 * JPG to PDF and PNG to PDF exist twice on the site, here under /pdf-tools/
 * and as image-converter pair pages. Both run the same jsPDF engine (one
 * page per image), so they are one job with two URLs competing for the same
 * query. The Image Converter cluster is the canonical parent: its pair pages
 * carry the deep worked-example content, the sitewide nav/footer links
 * already point there, and all 13 image-to-PDF pairs live in that family.
 * The /pdf-tools/ pages stay live and functional (URLs unchanged) but
 * canonicalize to the image-converter versions, leave the sitemap, and every
 * internal link points at the canonical URL via pdfToolHref().
 */
export const PDF_TOOL_CANONICAL_OVERRIDES: Record<string, string> = {
  "jpg-to-pdf": "/image-converter/jpg-to-pdf",
  "png-to-pdf": "/image-converter/png-to-pdf",
};

/** Public href for a PDF tool, honoring canonical-parent overrides. */
export function pdfToolHref(slug: string): string {
  return PDF_TOOL_CANONICAL_OVERRIDES[slug] ?? `/pdf-tools/${slug}`;
}

export function pdfToolsByCategory(cat: PdfToolCategory): PdfToolDef[] {
  return pdfTools.filter((t) => t.category === cat);
}

export const pdfToolCategories: PdfToolCategory[] = [
  "Convert",
  "Edit & Organize",
  "Security",
  "Extract & Analyze",
  "Repair & Compare",
];
