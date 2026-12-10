import type { BlogPost } from "@/lib/blog";

export const batch49: BlogPost[] = [
  {
    slug: "convert-pdf-file-to-excel-tables",
    title: "How to Convert a PDF File to Excel Tables",
    seoTitle: "How to Convert a PDF File to Excel Tables",
    excerpt:
      "To convert a PDF file to Excel, use Excel's Get Data From PDF on Windows for a text PDF, a free converter like Adobe Acrobat Online or iLovePDF for a quick one-off, or copy and paste plus Text to Columns for a single table. Scanned PDFs need OCR first, and every method needs a short cleanup pass.",
    author: "Wahaj Ansari",
    publishedAt: "2026-12-09",
    readingTime: 12,
    category: "PDF",
    tags: ["PDF to Excel", "Excel", "PDF Tables", "Spreadsheet", "OCR", "Power Query"],
    content: `<p># How to Convert a PDF File to Excel Tables</p>
<p>To convert a PDF file to Excel tables, use Excel's built-in Get Data From PDF if you are on Windows with Microsoft 365, use a free converter such as Adobe Acrobat Online or iLovePDF for a quick one-off file, or copy the table and paste it into Excel and clean it up with Text to Columns. Which one works depends on the PDF in front of you: a text-based PDF converts cleanly with almost any of them, while a scanned PDF is a picture of a page and needs OCR first, before any converter can see the numbers. This guide shows all four routes step by step, a worked example with a real checksum, the six errors that appear after almost every conversion, and the honest limits of doing it in a browser.</p>
<p>One honest note before the methods. BeYourTools cannot extract tables from a PDF in the browser. Table extraction needs layout analysis, detecting where each cell starts and ends and how a table continues across pages, and that needs a server-side pipeline browsers cannot run reliably. Our <a href="/pdf-tools/pdf-to-excel">PDF to Excel</a> page says so plainly and points to the free tools that do the job. The last section of this guide covers the jobs around the table that this site can do: splitting out the pages you need, pulling plain text, and shrinking a scan before you upload it elsewhere.</p>
<h2>Why a PDF Table Is Not a Spreadsheet Yet</h2>
<p>A PDF does not store a table. It stores text positioned near some lines: this word goes at this x and y coordinate, that number goes a little further right, a line runs underneath. The grid you see is visual. Excel, by contrast, thinks in cells, rows, and columns, and a formula needs to know exactly which cell a number lives in. A converter has to guess the grid back from the layout, and every guess can be wrong. That is the whole difficulty, and it explains why the same file converts beautifully in one tool and badly in another.</p>
<p>Three things make the guess harder. First, multi-line headers: a header that reads "Total amount (USD)" over two lines often arrives as two rows, which pushes every data row down by one. Second, right-aligned currency: a column of prices that sits a little too far right can land one column over, so the price appears under the wrong heading. Third, tables that span pages: a converter may treat the repeated header on page two as a data row, or drop the rows that cross the page break. None of these is a bug in your file. They are the normal cost of turning a picture of a grid into a real grid, and the cleanup section below is built around them.</p>
<h2>First, Check What Kind of PDF You Have</h2>
<p>This ten-second test decides which method will work. Open the PDF and try to highlight a few words in the table with your cursor, or press Ctrl+F on Windows or Cmd+F on a Mac and search for a number you can see on the page.</p>
<p>If the text highlights or the search finds it, the PDF is text-based, usually exported from Word, Excel, or accounting software. You can extract the data directly, and the numbers should be exact. If nothing highlights, the PDF is scanned, which means it is really a picture of a page. You need OCR, optical character recognition, to turn the picture into text, and OCR makes mistakes you will have to check for. A third case is mixed: some pages are text and some are scans, which is common in bank statements that mix a printed summary with scanned cheques. For a mixed file, convert the text pages with a normal method and run OCR on the scanned pages separately, then combine the two sheets by hand.</p>
<h2>The Four Methods at a Glance</h2>
<table>
<tr><th>Method</th><th>Best for</th><th>Cost</th><th>Catch</th></tr>
<tr><td>Excel Get Data From PDF</td><td>Text PDFs, repeat jobs</td><td>Included in Microsoft 365 on Windows</td><td>Windows only, not on Mac</td></tr>
<tr><td>Free online converter</td><td>One-off files, any computer</td><td>Free with limits</td><td>File is uploaded to a server</td></tr>
<tr><td>Copy, paste, Text to Columns</td><td>One small table</td><td>Free</td><td>Needs manual cleanup</td></tr>
<tr><td>Open in Word, then copy</td><td>Tables Word recognises well</td><td>Free with Word or LibreOffice</td><td>Large files take a while to open</td></tr>
</table>
<p>Read the table as a starting point, not a verdict. If you have Excel on Windows and the same kind of statement every month, the first method is the one to learn, because it remembers the steps and can repeat them. If you have one file and no Excel, the second method is fastest. If the table is small and you are in a hurry, the third method is often quicker than signing up anywhere.</p>
<h2>Method 1: Excel Get Data From PDF on Windows</h2>
<p>If you have Excel for Microsoft 365 on Windows, this is the best option for a text-based PDF, because it reads the actual table structure instead of guessing from pasted text. Microsoft notes the PDF connector needs .NET Framework 4.5 or later, which is already present on any modern Windows machine.</p>
<ol>
<li>Open Excel and go to Data, then Get Data, then From File, then From PDF, and pick your file.</li>
<li>The Navigator lists what it found: items named Table001, Table002 and so on, plus whole Page items. Click each one to preview it.</li>
<li>Choose Transform Data rather than Load if anything looks off. This opens Power Query, where you can delete junk rows, promote the first row to headers, and set column types before the data reaches your sheet.</li>
<li>For a table that runs across several pages, tick Select multiple items, pick all the matching table items, and combine them in Power Query with Home, then Append Queries.</li>
<li>Load the result into a sheet, then run the checksum from the worked example below before you trust it.</li>
</ol>
<p>Two limits to know. The PDF connector is not available in Excel for Mac, and Microsoft says there is no way to switch it on there, so Mac users should use one of the other methods. And a scanned PDF will show no tables in the Navigator at all, because there is no text layer to read, which is your cue to use the OCR route in the scanned section below.</p>
<h2>Method 2: A Free Online Converter</h2>
<p>For a one-off file, a free online converter is the fastest route. Adobe Acrobat Online and iLovePDF both offer free PDF to Excel conversion, with limits on file size or the number of conversions per day. The steps are the same in both: upload the PDF, wait for the conversion, download the .xlsx file, and open it in Excel, LibreOffice Calc, or Google Sheets.</p>
<p>The conversion itself is usually good on a clean text PDF. The work is in the check afterwards, because a converter that guesses a grid will sometimes guess wrong, and the wrong guess looks plausible until you add the numbers up. Check the result cell by cell on the first page, and always run the checksum below. Merged cells, multi-line cells, and tables split across pages are the usual failure points, and they are all fixable in Excel once you know to look for them.</p>
<p>One trade-off is worth stating plainly. An online converter runs on a server, so your file is uploaded. Do not use a free online converter for a file with account numbers, salaries, or medical details you would not email to a stranger. For sensitive files, use Excel on your own machine, or strip the sensitive columns out of a copy of the PDF before uploading it.</p>
<h2>Method 3: Copy, Paste, and Text to Columns</h2>
<p>This is the method everyone tries first, and for a small table it is often the quickest, if you know how to clean up the result. Start by opening the PDF, selecting the table, copying it, and pasting it into Excel at cell A1. What usually happens is that each row lands in a single cell, with the columns separated by spaces or tabs. That is where Text to Columns comes in.</p>
<ol>
<li>Select the whole pasted column, then go to Data, then Text to Columns.</li>
<li>Choose Delimited, then tick the delimiter that matches your data, usually Tab or Space, and check the preview at the bottom.</li>
<li>In the last step, set each column's type: General for most columns, Text for codes with leading zeros, Date for date columns.</li>
<li>Click Finish, then run the checksum below.</li>
</ol>
<p>The classic trap is a product name with a space in it. Take a row that reads "Printer paper 12 4.99", meaning the item Printer paper, quantity 12, price 4.99. Split on spaces and you get four columns, Printer, paper, 12, 4.99, instead of three, and every row below shifts the same way. The fix is to paste with tabs instead of spaces where the PDF offers it, or to use Fixed width in the Text to Columns wizard and draw the column breaks by hand. Either way, check the first and last rows after the split, because a shifted column is easy to miss in the middle of a long table.</p>
<h2>Method 4: Open the PDF in Word First</h2>
<p>Microsoft Word has surprisingly strong PDF conversion, and it can save a table that the other methods mangle. Open Word, choose File, then Open, navigate to your PDF, and accept the message that Word will convert it into an editable document. Tables often come through as real Word tables, which you can copy and paste into Excel with the columns intact. If you do not have Word, LibreOffice Writer opens PDFs the same way and is free.</p>
<p>This route is best when the PDF is a report with a few tables mixed into paragraphs, because Word keeps the tables and the text together and you can pick out just the table you need. It is slower than the other methods on a long file, because Word has to rebuild the whole document before you can touch the table, so for a 40-page statement with one table per page, Excel Get Data or an online converter will be faster.</p>
<h2>Scanned PDFs: OCR First, Then Convert</h2>
<p>A scanned PDF has no text to extract, so every method above fails until OCR reads the words off the images. Three free routes work well. Adobe Scan on a phone can scan a paper sheet and export it as a searchable PDF, which you then convert with any method above. Google Drive can do the same for a file you already have: upload the PDF, right-click it, choose Open with, then Google Docs, and Google runs OCR and gives you editable text. The table structure often does not survive that step, so you may need to paste the text into Google Sheets and rebuild the columns by hand.</p>
<p>Excel itself has a picture route. Take a clear screenshot of the table, then use Data, then From Picture, on the Data tab. Excel shows a preview and flags the cells it is not sure about. Review every flagged cell before you insert the data, because an OCR read of a 7 as a 1, or a 0 as an O, will not show up in a checksum. Whatever OCR route you pick, budget time for proofreading: a 100-row table with a 2 percent character error rate has about two wrong cells in it, and they are never in the row you check first.</p>
<h2>Worked Example: A Six-Row Expense Table, End to End</h2>
<p>Take a one-page expense report with six rows: office rent 1,240.50, internet 89.99, software 312.75, stationery 45.00, a laptop 1,099.00, and travel 67.25. Convert it with any method above, then check it the same way every time. First, add the Amount column in Excel with SUM. The correct total is 2,854.49: 1,240.50 plus 89.99 is 1,330.49, plus 312.75 is 1,643.24, plus 45.00 is 1,688.24, plus 1,099.00 is 2,787.24, plus 67.25 is 2,854.49. Second, compare that total with the total printed on the PDF. If they match, the rows are complete and the numbers are right. If they differ, something is missing, doubled, or in the wrong column, and the difference itself tells you where to look: a shortfall of exactly 45.00 means the stationery row did not make it, and a shortfall of 67.25 means the travel row is missing.</p>
<p>Third, check the row count. Six rows in the PDF should be six rows in Excel, plus one header row. If Excel shows seven data rows, a header has repeated as data, which is the most common extra-row error on multi-page tables. If it shows five, a row was dropped, usually the one that crossed a page break. This three-step check, total, difference, row count, takes under a minute and catches almost every conversion error before it reaches a report.</p>
<h2>Six Errors You Will Meet, and the Fix for Each</h2>
<table>
<tr><th>What you see</th><th>Why it happened</th><th>Fix</th></tr>
<tr><td>Numbers will not add up, and SUM returns 0</td><td>The numbers arrived as text, not values</td><td>Select the column, use Data, then Text to Columns, then Finish, which re-parses the cells as numbers</td></tr>
<tr><td>Dates flipped: 03/04/2026 became 4 March instead of 3 April</td><td>The converter guessed US month-first order</td><td>Set the column type to Date with the right locale in Text to Columns, or use DATEVALUE after checking a few rows</td></tr>
<tr><td>A header row appears in the middle of the data</td><td>The table repeats its header on every page</td><td>Filter the sheet by the header text and delete those rows, or remove them in Power Query before loading</td></tr>
<tr><td>One row split into two rows</td><td>A multi-line cell was read as two lines</td><td>Join the two rows by hand, or merge the cell contents with a formula and delete the spare row</td></tr>
<tr><td>Negative amounts show as (1,240.50)</td><td>Accounting format uses brackets for negatives</td><td>Excel reads (1,240.50) as negative 1,240.50 once the cell is a number, so re-parse with Text to Columns first</td></tr>
<tr><td>Footnote text lands inside the table</td><td>Footnotes sit inside the table area on the page</td><td>Filter rows by the expected pattern, for example rows with no amount, and delete the footnote rows</td></tr>
</table>
<h2>What to Do on BeYourTools</h2>
<p>This site cannot pull a table out of a PDF, and it says so on the <a href="/pdf-tools/pdf-to-excel">PDF to Excel</a> page rather than pretending otherwise. What it can do is the work around the conversion, all in your browser with no upload. Use our <a href="/pdf-tools/split-pdf">Split PDF</a> tool to cut out just the pages that hold the table, so the converter you use elsewhere only sees the pages that matter and the repeated headers from other pages never enter the sheet. Use our <a href="/pdf-tools/pdf-to-text">PDF to Text</a> tool when you only need the words, for example to search a long report for one figure. Use our <a href="/pdf-tools/pdf-to-csv">PDF to CSV</a> tool for a quick one-row-per-page excerpt, which is enough for an inventory of a document but not a real table. And use our <a href="/pdf-tools/pdf-compressor">PDF Compressor</a> to shrink a heavy scanned file before you upload it to a converter with a size limit, which also makes the upload faster on a slow connection.</p>
<p>For the conversion itself, use Excel Get Data From PDF on Windows, Adobe Acrobat Online, or iLovePDF, as described above, then bring the .xlsx file back here only if you need the words out of it again. If your document is a report rather than a table, our guide on <a href="/blog/convert-pdf-to-markdown">converting a PDF to Markdown</a> covers the five free methods that keep the document structure, and our guide on <a href="/blog/convert-pdf-to-word-without-losing-formatting">converting a PDF to Word without losing formatting</a> covers the same problem from the Word side, including the Excel detour for large tables. For a file that is simply too big to upload anywhere, our guide on <a href="/blog/reduce-pdf-file-size-without-losing-quality">reducing PDF file size without losing quality</a> shows how to shrink it first.</p>
<h2>Which Method Should You Pick?</h2>
<table>
<tr><th>Your PDF</th><th>Pick this</th><th>Why</th></tr>
<tr><td>Text PDF, one table, you have Excel on Windows</td><td>Get Data From PDF</td><td>Reads the real structure and repeats cleanly next month</td></tr>
<tr><td>Text PDF, one-off, any computer</td><td>Adobe Acrobat Online or iLovePDF</td><td>Fastest path from file to spreadsheet</td></tr>
<tr><td>Text PDF, one small table</td><td>Copy, paste, Text to Columns</td><td>No upload, no install, done in two minutes</td></tr>
<tr><td>Report with tables mixed into text</td><td>Open in Word, copy the table</td><td>Word rebuilds real tables you can pick out one by one</td></tr>
<tr><td>Scanned PDF, any table</td><td>OCR first, then any method above</td><td>No text layer means no conversion until OCR runs</td></tr>
<tr><td>Sensitive file with account numbers</td><td>Excel on your own machine</td><td>Nothing is uploaded to a server</td></tr>
</table>
<p>The method matters less than the check afterwards. Pick the route that fits your computer and your file, run the three-step check, total, difference, row count, and fix the errors in the table above. A conversion that passes the checksum is a conversion you can trust, whichever tool produced it.</p>
<h2>Frequently Asked Questions</h2>
<dl>
<dt>Can I convert a PDF to Excel for free?</dt>
<dd>Yes. Excel for Microsoft 365 on Windows converts PDF tables for free with Data, then Get Data, then From File, then From PDF. Adobe Acrobat Online and iLovePDF both offer free PDF to Excel conversion with limits on file size or daily conversions. Google Drive can also open a PDF with Google Docs, which runs OCR on scans, though the table layout often needs rebuilding by hand afterwards.</dd>
<dt>Why do my numbers paste as text, and how do I fix them?</dt>
<dd>Numbers arrive as text when the converter copies the characters without marking the cell as a number, so SUM ignores them and returns 0. Select the column, use Data, then Text to Columns, then Finish, which re-parses the cells and turns them into real numbers. If a few cells still resist, the VALUE function converts one cell at a time, and Paste Special, then Values, can strip leftover formatting.</dd>
<dt>Does Excel for Mac convert PDF to Excel?</dt>
<dd>No, not with the built-in connector. Get Data From PDF is Windows only, and Microsoft says there is no way to switch it on in Excel for Mac. Mac users should use a free online converter such as Adobe Acrobat Online or iLovePDF, open the PDF in Word and copy the table, or use Google Sheets: upload the PDF to Google Drive, open it with Google Docs, then copy the text into a sheet and rebuild the columns.</dd>
<dt>How do I convert a scanned PDF to Excel?</dt>
<dd>Run OCR first, because a scanned PDF is a picture with no text layer to convert. Adobe Scan can scan a paper sheet into a searchable PDF, Google Drive can open a PDF with Google Docs and run OCR on it, and Excel can read a screenshot of a table with Data, then From Picture. Once the text exists, convert it with any method in this guide, and proofread every flagged cell, because OCR can misread a 7 as a 1 or a 0 as an O.</dd>
<dt>How do I convert only one table from a long PDF?</dt>
<dd>Cut the pages first, then convert only those. Our Split PDF tool extracts the pages that hold the table into a smaller file, which you then convert on its own, so headers and tables from other pages never enter the sheet. In Excel, Get Data From PDF also lets you pick individual tables from the Navigator, so you can load Table002 and ignore the rest.</dd>
<dt>Will the formatting survive the conversion?</dt>
<dd>The values and the grid usually survive, but the formatting does not. Fonts, colours, borders, and cell shading are rebuilt by the converter or dropped entirely, and merged cells often come through as separate cells. Expect to reapply number formats, column widths, and header styling in Excel after the data lands, and keep the original PDF open beside the sheet while you check the first page.</dd>
</dl>`,
  },
];
