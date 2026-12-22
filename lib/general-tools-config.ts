/**
 * General tools configuration: Text Tools, Developer Tools, Calculators.
 * All tools are 100% client-side. Each entry carries unique human-written
 * copy (tagline, how-to, FAQs) used by GeneralToolPageShell.
 */

export type GeneralToolCategory = "Text Tools" | "Developer Tools" | "Calculators";

export interface GeneralToolFAQ {
  question: string;
  answer: string;
}

export interface GeneralTool {
  slug: string;
  name: string;
  description: string;
  category: GeneralToolCategory;
  /** Hub page path, e.g. "/text-tools" */
  hub: string;
  title: string;
  metaDescription: string;
  tagline: string;
  keywords: string[];
  howTo: { title: string; text: string }[];
  features: string[];
  faqs: GeneralToolFAQ[];
  related: string[];
}

export const GENERAL_HUBS: { slug: string; path: string; name: string; description: string }[] = [
  {
    slug: "text-tools",
    path: "/text-tools",
    name: "Text Tools",
    description: "Count words, convert case, encode URLs and generate placeholder text - free, in your browser.",
  },
  {
    slug: "developer-tools",
    path: "/developer-tools",
    name: "Developer Tools",
    description: "Regex tester, UUID and password generators, hash calculator and timestamp converter for developers.",
  },
  {
    slug: "calculators",
    path: "/calculators",
    name: "Calculators",
    description: "Everyday calculators and handy utilities: percentages, BMI, age, unit conversion, scientific math, timers, time zones and more - instant answers with no sign-up.",
  },
];

export const generalTools: GeneralTool[] = [
  // ══════════════════════════ TEXT TOOLS ══════════════════════════
  {
    slug: "word-counter",
    name: "Word Counter",
    description: "Count words, characters, sentences and paragraphs with reading time, readability scores, word targets and keyword density.",
    category: "Text Tools",
    hub: "/text-tools",
    title: "Word Counter - Count Words & Characters Online | BeYourTools",
    metaDescription:
      "Free online word counter: words, characters, sentences, paragraphs, reading time and keyword density. Live counts as you type - no sign-up.",
    tagline:
      "Writing to a limit? Paste your text and watch live counts for words, characters, sentences and reading time update as you type - plus Flesch readability scores, a word-count target tracker, and autosave that keeps your draft safe.",
    keywords: ["word counter", "character counter", "count words online", "word count tool", "reading time calculator", "keyword density checker"],
    howTo: [
      { title: "Paste or type", text: "Drop your text into the editor - a novel chapter, an essay, a tweet draft, anything." },
      { title: "Read live stats", text: "Words, characters (with and without spaces), sentences and paragraphs update with every keystroke." },
      { title: "Check reading time", text: "See estimated reading and speaking time based on average speeds." },
      { title: "Inspect keywords", text: "The top-5 keyword density table shows which words dominate your text." },
    ],
    features: [
      "Live word, character and sentence counts",
      "Characters with and without spaces",
      "Reading and speaking time estimates",
      "Flesch Reading Ease and grade-level scores",
      "Word-count target tracker with progress bar",
      "Autosave - your draft survives a refresh",
      "Top-5 keyword density analysis",
      "Paragraph and sentence breakdown",
      "Private - text never leaves your browser",
    ],
    faqs: [
      { question: "How are words counted?", answer: "Words are sequences of characters separated by whitespace. Hyphenated compounds count as one word, which matches how most editors and publishing platforms count." },
      { question: "What is keyword density and why does it matter?", answer: "Keyword density is how often a word appears relative to total words. Writers use it to spot accidental repetition; SEOs use it as a rough check that a target phrase appears naturally without stuffing." },
      { question: "How is reading time estimated?", answer: "We use 200 words per minute for silent reading and 130 for speaking aloud - widely used averages. Dense technical text will take most people a little longer." },
      { question: "What do the readability scores mean?", answer: "Flesch Reading Ease runs 0-100, where higher is easier: 60-70 suits a general audience, 30-50 is typical of academic writing. The grade level estimates the US school grade needed to follow the text. Shorten sentences and swap long words for simple ones to raise the score." },
      { question: "How does the word target work?", answer: "Type a target like 500 into the target box and a progress bar tracks your draft against it, telling you how many words remain. Both your text and the target are autosaved in this browser." },
      { question: "Is there a text length limit?", answer: "No hard limit. The counter handles book-length text comfortably since everything runs locally in your browser." },
      { question: "Is my text uploaded anywhere?", answer: "No. Counting happens entirely in your browser tab. Your text is never sent to a server; the autosave lives in your own browser storage only." },
      { question: "Can I check a social media caption against its character limit?", answer: "Yes. Paste the caption and read the characters-with-spaces count, which is how platforms count. Common limits are 2,200 characters for an Instagram caption, 280 for an X post, and 3,000 for a LinkedIn post, but platforms change limits, so treat those as a check, not a guarantee, and confirm before posting." },
      { question: "How are hashtags and mentions counted?", answer: "Words are sequences separated by whitespace, so a hashtag or mention with no spaces counts as one word, just as it would in most editors. If you paste a caption with line breaks, each line break counts as a separator, not as a word." },
      { question: "Can I use the word target for a caption or bio?", answer: "Yes, for a word target, not a character target: type the word count you are aiming for and the progress bar tracks your draft against it. For a character limit, use the live character count instead, since the target tracker measures words." },
    ],
    related: ["case-converter", "text-diff-checker", "lorem-ipsum-generator", "url-encoder-decoder"],
  },
  {
    slug: "case-converter",
    name: "Case Converter",
    description: "Convert text between UPPER, lower, Title, camelCase, snake_case, kebab-case and more.",
    category: "Text Tools",
    hub: "/text-tools",
    title: "Case Converter - UPPER, lower, camelCase, snake_case | BeYourTools",
    metaDescription:
      "Free case converter: 16 styles including UPPER CASE, lower case, Title Case, camelCase, snake_case, kebab-case, CONSTANT_CASE, dot.case, path/case, Train-Case, aLtErNaTiNg and InVeRsE. Instant, in your browser.",
    tagline:
      "ACCIDENTALLY WROTE IN CAPS? Turn any text into the case you actually need - from code identifiers to proper headlines.",
    keywords: ["case converter", "upper to lower case", "camelcase converter", "snake case converter", "title case converter", "text case changer"],
    howTo: [
      { title: "Paste your text", text: "Drop in the text you want to transform." },
      { title: "Pick a case", text: "Choose from UPPER, lower, Title, Sentence, Capitalized, camelCase, PascalCase, snake_case, kebab-case, CONSTANT_CASE, dot.case, path/case, Train-Case, aLtErNaTiNg, InVeRsE or rAnDoM cAsE." },
      { title: "Copy the result", text: "The converted text appears instantly - copy it with one click." },
    ],
    features: [
      "16 case styles including code conventions",
      "camelCase, PascalCase, snake_case, kebab-case",
      "Sentence and Title case for prose",
      "Instant conversion as you type",
      "One-click copy",
    ],
    faqs: [
      { question: "What's the difference between camelCase and PascalCase?", answer: "camelCase starts lowercase (myVariableName) and is common in JavaScript; PascalCase starts uppercase (MyClassName) and is common for class names. snake_case (my_variable) is typical in Python, kebab-case (my-variable) in URLs and CSS." },
      { question: "How does Title Case handle small words?", answer: "Our Title Case capitalizes every word except short articles, prepositions and conjunctions (a, an, the, and, but, or, for, nor, on, at, to, from, by, of, in, vs), following standard headline style." },
      { question: "What do aLtErNaTiNg and InVeRsE do?", answer: "aLtErNaTiNg alternates lowercase/uppercase per letter for that mocking-spongebob meme style. InVeRsE flips the case of every letter: 'Hello' becomes 'hELLO' - handy for fixing text typed with Caps Lock on." },
      { question: "Does it work on large documents?", answer: "Yes - conversion is a simple local string operation, so even very long texts convert instantly." },
      { question: "How many case styles does the converter offer?", answer: "16. Alongside UPPER CASE, lower case, Title Case, Sentence case, camelCase, PascalCase, snake_case, and kebab-case, it also offers Capitalized Case, CONSTANT_CASE, dot.case, path/case, Train-Case, aLtErNaTiNg, InVeRsE, and rAnDoM cAsE. For example, hello world becomes HELLO_WORLD in CONSTANT_CASE, hello.world in dot.case, hello/world in path/case, Hello-World in Train-Case, and Hello World in Capitalized Case. The Every style at a glance section below the result shows all 16 on your own text, each with its own copy button." },
      { question: "Does Sentence case keep names and acronyms capitalized?", answer: "No. Sentence case lowercases every letter except the first letter of each sentence, so names and acronyms lose their capitals. For example, the Eiffel Tower is in Paris. NASA launched a rocket becomes The eiffel tower is in paris. Nasa launched a rocket. Title Case does the same kind of folding: it lowercases each word first and then capitalizes it, so NASA becomes Nasa. If your text has names, acronyms, or brand spellings such as iPhone, check the result and fix those words by hand after converting." },
      { question: "What does Remove extra spaces do, and how do I re-roll rAnDoM cAsE?", answer: "Remove extra spaces cleans the text before converting: it collapses runs of spaces and tabs to a single space, trims every line, and drops empty lines. For example, pasting hello, three spaces, world, then a blank line, then spaced out gives hello world on the first line and spaced out on the second, with the blank line gone. Random case gives each letter an independent 50-50 chance of upper or lower case, so a 10 letter word has 1,024 possible mixes. Press Shuffle random case to re-roll a fresh mix." },
    ],
    related: ["word-counter", "text-diff-checker", "url-encoder-decoder", "lorem-ipsum-generator"],
  },
  {
    slug: "lorem-ipsum-generator",
    name: "Lorem Ipsum Generator",
    description: "Generate placeholder text by paragraphs, sentences or words for mockups and layouts.",
    category: "Text Tools",
    hub: "/text-tools",
    title: "Lorem Ipsum Generator - Placeholder Text | BeYourTools",
    metaDescription:
      "Free lorem ipsum generator: create placeholder text by paragraphs, sentences or words. Optional classic 'Lorem ipsum…' start. Copy or download.",
    tagline:
      "Designing a layout that needs realistic-looking text? Generate exactly as much lorem ipsum as you need - no more, no less.",
    keywords: ["lorem ipsum generator", "placeholder text generator", "dummy text generator", "lorem ipsum paragraphs"],
    howTo: [
      { title: "Choose a unit", text: "Generate by paragraphs, sentences or individual words." },
      { title: "Set the amount", text: "Dial in exactly how much filler text your mockup needs." },
      { title: "Toggle the classic start", text: "Begin with the traditional 'Lorem ipsum dolor sit amet…' or start mid-flow." },
      { title: "Copy or download", text: "Copy to clipboard or download as a .txt file." },
    ],
    features: [
      "Paragraph, sentence, word, list and character modes",
      "Bullet-list placeholder mode for navs and cards",
      "Exact character-count mode for tight spaces",
      "One-click HTML output (<p>, <ul>, <li>)",
      "Classic opening toggle",
      "Varied sentence lengths for realism",
      "Copy to clipboard in one click",
      "Download as .txt or .html",
    ],
    faqs: [
      { question: "What is lorem ipsum?", answer: "Lorem ipsum is scrambled Latin-derived placeholder text used in design since the 1960s. It looks like real copy so layouts can be judged on typography and spacing without readable content distracting reviewers." },
      { question: "Why not just use real text?", answer: "Real text invites people to critique the words instead of the design. Placeholder text keeps feedback focused on layout, and it fills space realistically unlike repeating 'test test test'." },
      { question: "How do I get lorem ipsum as HTML?", answer: "Turn on 'Wrap in HTML tags': paragraphs come wrapped in <p> tags and list items in a <ul>/<li> structure, ready to paste into a prototype. The download button saves it as a .html file." },
      { question: "What is the characters mode for?", answer: "It generates text trimmed to exactly the character count you ask for - useful for button labels, meta titles, card snippets and anywhere the copy must fit a fixed space." },
      { question: "Can I make a placeholder bullet list?", answer: "Yes - switch to the List mode. You get one sentence per item, shown as bullets, or wrapped in proper <ul>/<li> HTML with the HTML toggle on." },
      { question: "Is the generated text the same every time?", answer: "The word pool is fixed but sentences are assembled randomly, so each generation is unique. Toggle the classic start off for a fully fresh passage." },
      { question: "Can I use lorem ipsum commercially?", answer: "Yes - lorem ipsum is public domain filler with no copyright concerns. Just remember to replace it with real copy before publishing." },
    ],
    related: ["word-counter", "case-converter", "url-encoder-decoder"],
  },
  {
    slug: "url-encoder-decoder",
    name: "URL Encoder / Decoder",
    description: "Percent-encode and decode URLs with encodeURIComponent and full-URI modes.",
    category: "Text Tools",
    hub: "/text-tools",
    title: "URL Encoder Decoder - Percent-Encode URLs Online | BeYourTools",
    metaDescription:
      "Free URL encoder/decoder: percent-encode query strings with encodeURIComponent or encode full URIs. Decode URLs back instantly, in your browser.",
    tagline:
      "Query parameters breaking your links? Encode them properly - or decode a mangled %20-filled URL back into something readable.",
    keywords: ["url encoder", "url decoder", "percent encode url", "encodeuricomponent online", "decode url online"],
    howTo: [
      { title: "Paste your text or URL", text: "Drop in a full URL or just the query string you need encoded." },
      { title: "Choose encode or decode", text: "Switch tabs depending on which direction you're going." },
      { title: "Pick a mode", text: "Use Component mode for query values (encodes / ? & =) or Full URI mode to keep a URL's structure intact." },
      { title: "Copy the result", text: "The output updates live - copy it when it looks right." },
    ],
    features: [
      "encodeURIComponent and encodeURI modes",
      "Live encode/decode as you type",
      "Recursive decode for double-encoded strings",
      "Treat + as space (form-encoding mode)",
      "Convert a whole list of URLs line by line",
      "Handles unicode and emoji correctly",
      "One-click copy",
    ],
    faqs: [
      { question: "What's the difference between the two encode modes?", answer: "Component mode (encodeURIComponent) encodes everything except unreserved characters - use it for individual query values. Full URI mode (encodeURI) leaves : / ? & = # alone so a complete URL stays a valid URL." },
      { question: "When do I need URL encoding?", answer: "Whenever text goes inside a URL query string: spaces, ampersands, question marks, unicode characters and emoji all need percent-encoding or they'll corrupt the URL's structure." },
      { question: "Why does my URL show %20 instead of spaces?", answer: "%20 is the percent-encoded form of a space. Paste the URL into the Decode tab to turn it back into readable text." },
      { question: "What is recursive decoding?", answer: "Sometimes a string gets encoded twice, so decoding once still leaves %25 sequences behind (for example, %2520). Turn on 'Decode recursively' and the tool keeps decoding - up to 16 passes - until the text stops changing." },
      { question: "Why does a plus sign turn into a space?", answer: "HTML forms encode spaces as + rather than %20. If you are decoding form data, enable 'Treat + as space' so plus signs decode to spaces instead of staying as plus signs." },
      { question: "Can I convert many URLs at once?", answer: "Yes - enable 'Process each line separately', paste one URL per line, and every line is encoded or decoded on its own. Copy the whole result in one click." },
      { question: "Does it handle non-English characters?", answer: "Yes - unicode characters are UTF-8 encoded first, then percent-encoded, which is the web standard. Emoji work too." },
    ],
    related: ["base64", "case-converter", "word-counter", "json-formatter"],
  },
  {
    slug: "text-diff-checker",
    name: "Text Diff Checker",
    description: "Compare two texts side by side and highlight every added, removed and changed line and word.",
    category: "Text Tools",
    hub: "/text-tools",
    title: "Text Diff Checker - Compare Two Texts Online | BeYourTools",
    metaDescription:
      "Free text diff checker: paste two versions of any text and see added, removed and changed lines highlighted, with word-level detail. Runs in your browser, nothing is uploaded.",
    tagline:
      "Two versions of a document and no idea what changed? Paste both and every added, removed and edited line is highlighted, down to the exact words that differ.",
    keywords: ["text diff checker", "compare two texts", "diff checker online", "text compare tool", "find differences between two texts", "document comparison"],
    howTo: [
      { title: "Paste the original", text: "Drop the first version of your text into the left box." },
      { title: "Paste the changed version", text: "Drop the second version into the right box. The comparison runs as you type." },
      { title: "Read the highlights", text: "Green lines were added, red lines were removed, and changed lines show the exact words that differ in both versions." },
      { title: "Tune the comparison", text: "Ignore case or ignore whitespace when formatting differences should not count as changes." },
    ],
    features: [
      "Line-by-line comparison with added and removed lines highlighted",
      "Word-level highlighting inside changed lines",
      "Ignore case and ignore whitespace options",
      "Live diff as you type, no button to press",
      "Counts of added, removed and changed lines",
      "Works for prose, code, config files and lists",
      "Private - both texts stay in your browser",
    ],
    faqs: [
      { question: "How does the text diff checker work?", answer: "It compares the two texts line by line using a longest-common-subsequence diff, the same family of algorithm behind version control. Lines only in the second text are marked added, lines only in the first are marked removed, and lines that were edited are paired up so the changed words can be highlighted inside them." },
      { question: "What is the difference between line diff and word diff?", answer: "Line diff tells you which lines were added, removed or edited. Word diff goes one level deeper inside an edited line and highlights the exact words that changed, so a one-word fix in a long paragraph is easy to spot instead of re-reading the whole line." },
      { question: "Can I compare code or config files?", answer: "Yes. Paste any plain text: source code, JSON, config files, logs or lists. For JSON specifically, the JSON Diff tool compares structure rather than text, which is better when key order changed but values did not." },
      { question: "What does ignore whitespace do?", answer: "It treats lines that differ only in spaces or tabs as identical. Turn it on when one version was re-indented or copied through a tool that changed spacing, and you only care about real content changes." },
      { question: "Can you show an example?", answer: "Say the original reads 'The meeting is on Tuesday at 10.' and the changed version reads 'The meeting is on Wednesday at 10. Bring the report.' The checker marks that line as changed and highlights just 'Tuesday' in the original and 'Wednesday. Bring the report.' in the new version, so you see exactly what was edited without re-reading both texts. Added lines show green, removed lines show red, and the counts at the top summarise the whole comparison." },
      { question: "Is there a size limit?", answer: "There is no upload limit because nothing is uploaded. Typical documents and code files compare instantly. If two very large texts differ in almost every line, the comparison can exceed what a browser tab can diff in one pass; the tool then asks you to compare smaller sections at a time instead of freezing." },
      { question: "Are my texts uploaded anywhere?", answer: "No. The comparison runs entirely in your browser. Neither text is sent to a server, which makes the tool safe for contracts, drafts and private documents." },
    ],
    related: ["word-counter", "case-converter", "lorem-ipsum-generator", "url-encoder-decoder"],
  },
  // ════════════════════════ DEVELOPER TOOLS ════════════════════════
  {
    slug: "password-generator",
    name: "Password Generator",
    description: "Generate strong random passwords with Web Crypto - length, character sets, entropy meter.",
    category: "Developer Tools",
    hub: "/developer-tools",
    title: "Password Generator - Strong Random Passwords | BeYourTools",
    metaDescription:
      "Free secure password generator using Web Crypto (never Math.random). Length slider, character sets, exclude-ambiguous option, entropy meter. 100% offline.",
    tagline:
      "Stop reusing passwords. Generate cryptographically strong ones with real randomness - created in your browser, never sent anywhere.",
    keywords: ["password generator", "strong password generator", "random password", "secure password generator", "generate strong password"],
    howTo: [
      { title: "Set the length", text: "Drag the slider - 16+ characters is a solid default for important accounts." },
      { title: "Choose character sets", text: "Toggle uppercase, lowercase, numbers and symbols. More sets mean more entropy per character." },
      { title: "Exclude ambiguous characters", text: "Optionally drop lookalikes like 0/O, 1/l/I for passwords you might type by hand." },
      { title: "Generate and copy", text: "Generate one password or a batch, check the strength meter, and copy what you need." },
    ],
    features: [
      "crypto.getRandomValues - never Math.random",
      "Random passwords: length slider up to 128 characters",
      "Memorable passphrase mode (word-based)",
      "Uppercase, lowercase, numbers, symbols toggles",
      "Guaranteed minimum numbers and symbols",
      "Exclude-ambiguous-characters option",
      "Batch generation (up to 50)",
      "Live entropy strength meter",
      "Works fully offline",
    ],
    faqs: [
      { question: "Are these passwords truly random?", answer: "Yes. The generator uses crypto.getRandomValues(), the browser's cryptographically secure random number generator - the same primitive behind TLS keys. It never uses Math.random(), which is predictable and unsafe for secrets." },
      { question: "How long should my password be?", answer: "For a random password with all character sets, 16 characters gives about 105 bits of entropy - far beyond brute-force reach. 20+ is comfortable overkill. Length beats complexity: a long simple password outperforms a short complex one." },
      { question: "What does the entropy meter mean?", answer: "Entropy (bits) measures how many guesses an attacker needs on average: bits = length × log2(pool size). 80+ bits is strong, 100+ is excellent. The meter updates live as you change options." },
      { question: "Are passphrases as strong as random passwords?", answer: "Each word adds about 9 bits of entropy, so a 4-word passphrase has roughly 37 bits - fine for low-stakes logins and far easier to type than a random string. For a master password or Wi-Fi key, use 6-8 words (55-75 bits) plus the number and capitalization options." },
      { question: "Why set minimum numbers or symbols?", answer: "Many sites require at least one digit or symbol. Instead of regenerating until a password happens to include one, set the minimums and every generated password in the batch meets the rule on the first try." },
      { question: "Are my generated passwords stored or sent anywhere?", answer: "No. Generation happens in your browser's memory using Web Crypto. Nothing is transmitted, logged or stored - close the tab and they're gone unless you saved them." },
      { question: "Should I use the same generated password everywhere?", answer: "No - generate a unique password per site and store them in a password manager. This tool makes that painless: generate a batch and save each one." },
    ],
    related: ["uuid-generator", "hash-generator", "regex-tester"],
  },
  {
    slug: "regex-tester",
    name: "Regex Tester",
    description: "Test regular expressions live with match highlighting, capture groups and a cheatsheet.",
    category: "Developer Tools",
    hub: "/developer-tools",
    title: "Regex Tester - Test Regular Expressions Online | BeYourTools",
    metaDescription:
      "Free regex tester: live match highlighting, capture group listing, flags, common-pattern presets and a quick cheatsheet. JavaScript regex in your browser.",
    tagline:
      "Regex not matching and you can't see why? Paste your pattern and test string - matches light up live while you debug.",
    keywords: ["regex tester", "regular expression tester", "test regex online", "regex debugger", "regex cheatsheet"],
    howTo: [
      { title: "Enter your pattern", text: "Type the regex without slashes, then toggle flags (g, i, m, s, u) as needed." },
      { title: "Add test text", text: "Paste the string you're matching against - logs, form input, whatever it is." },
      { title: "Inspect matches", text: "Matches highlight in the text; the panel below lists each match with its capture groups." },
      { title: "Try a preset", text: "Stuck? Load a common pattern (email, URL, date…) and adapt it." },
    ],
    features: [
      "Live match highlighting",
      "Capture group listing per match",
      "Find-and-replace preview tab",
      "Shareable links that restore your test",
      "Flag toggles (g i m s u y)",
      "Common-pattern presets",
      "Built-in regex cheatsheet",
      "Clear invalid-pattern errors",
    ],
    faqs: [
      { question: "Which regex flavor is this?", answer: "JavaScript (the same engine as your browser). Most syntax transfers to Python, Java and PCRE, but lookbehind and some advanced features differ between flavors - always re-test in your target language." },
      { question: "Why is my pattern marked invalid?", answer: "The error message shows the browser's exact complaint - usually an unclosed bracket, a stray backslash, or a bad quantifier. Fix it in the pattern box and highlighting resumes instantly." },
      { question: "What's the difference between the g and m flags?", answer: "g (global) finds all matches instead of stopping at the first. m (multiline) makes ^ and $ match at line boundaries, not just the string's start/end. They're independent - you often want both." },
      { question: "How do capture groups work here?", answer: "Parentheses create numbered groups. Each match row expands to show group 1, 2, 3… with their captured text - use (?:…) for non-capturing groups when you don't need the value." },
      { question: "How do I test a find-and-replace?", answer: "Switch to the Replace tab and type a replacement string. Use $1, $2 for capture groups, $& for the whole match, and $<name> for named groups. The result previews live, so you can sanity-check a bulk rename before touching real data." },
      { question: "How do share links work?", answer: "Click 'Copy share link' and the pattern, flags, test text and replacement are packed into the URL hash (after #r=). Anyone opening the link sees your exact test restored - handy for code reviews and Stack Overflow questions." },
      { question: "Is catastrophic backtracking a risk?", answer: "In this tester, a runaway pattern just freezes your tab briefly - close it if needed. In production code, avoid nested quantifiers like (a+)+ and prefer atomic groups or possessive quantifiers where your flavor supports them." },
    ],
    related: ["uuid-generator", "password-generator", "json-formatter", "case-converter"],
  },
  {
    slug: "uuid-generator",
    name: "UUID Generator",
    description: "Generate bulk v4 UUIDs with Web Crypto - uppercase/lowercase, hyphens on/off, copy all.",
    category: "Developer Tools",
    hub: "/developer-tools",
    title: "UUID Generator - Free Bulk v4 UUIDs & GUIDs Online | BeYourTools",
    metaDescription:
      "Free UUID generator: bulk v4 UUIDs and GUIDs with crypto.randomUUID(). Uppercase, hyphens on/off, copy-all. No sign-up, runs in your browser.",
    tagline:
      "Need a batch of IDs for a database seed, test fixtures, or API request tracking? Generate up to 1,000 v4 UUIDs in one click. Each one carries 122 random bits, and the format is identical to a Microsoft GUID, so it drops straight into code, SQL, and config files.",
    keywords: ["uuid generator", "guid generator", "generate uuid v4", "bulk uuid generator", "uuid v4 online", "random uuid generator", "uuid generator for database", "guid generator online"],
    howTo: [
      { title: "Set the count", text: "Choose how many UUIDs you need - 1 to 1000." },
      { title: "Pick formatting", text: "Toggle uppercase and hyphens to match your system's expected format." },
      { title: "Generate", text: "One click produces the full batch instantly. Press Generate again for a fresh batch with the same settings." },
      { title: "Copy", text: "Copy individual UUIDs or grab the whole list with Copy All, then paste straight into code, a seed script, or a SQL statement." },
    ],
    features: [
      "crypto.randomUUID() - real v4 randomness",
      "Bulk generation up to 1000",
      "Uppercase / lowercase toggle",
      "Hyphens on/off",
      "Copy individual or copy-all",
      "One per line for easy pasting",
      "Regenerate a fresh batch with the same settings",
      "GUID-compatible output for Microsoft stacks",
    ],
    faqs: [
      { question: "What UUID version is generated?", answer: "Version 4 (random). Each UUID has 122 random bits, generated by the browser's crypto.randomUUID() - the same API used by secure systems, not a Math.random() hack." },
      { question: "Can UUIDs collide?", answer: "In practice, no. With 122 random bits you'd need to generate about a billion UUIDs per second for 85 years to reach a 50% collision chance. For IDs, v4 is effectively unique." },
      { question: "Should I use UUIDs as database primary keys?", answer: "They work, but random UUIDs fragment indexes in some databases. If you need sortable IDs, consider UUIDv7 (time-ordered) - this tool generates v4, which is best for tokens, request IDs and test data." },
      { question: "What's the difference between UUID and GUID?", answer: "They're the same 128-bit format - GUID is just Microsoft's name for UUID. A v4 UUID works wherever a GUID is expected." },
      { question: "How do I read a UUID? What do the version and variant digits mean?", answer: "A v4 UUID looks like xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx. The 4 in the third group marks version 4 (random), and the first character of the fourth group is 8, 9, a or b, marking the standard variant. The rest is random hex." },
      { question: "How do I use these UUIDs in PostgreSQL or MySQL?", answer: "Paste them directly: PostgreSQL accepts them in a UUID column, and they match what gen_random_uuid() produces. In MySQL 8, they work with the UUID type or as a CHAR(36). For seed scripts, generate the batch, copy all, and paste one per row." },
      { question: "Can I generate UUIDs offline?", answer: "Once the page has loaded, yes. Generation uses your browser's built-in crypto API, so no network request is made while you generate, and nothing is sent to a server." },
    ],
    related: ["password-generator", "hash-generator", "regex-tester", "timestamp-converter"],
  },
  {
    slug: "hash-generator",
    name: "Hash Generator",
    description: "Hash text or files with MD5, SHA-1, SHA-256, SHA-384, SHA-512 - in your browser.",
    category: "Developer Tools",
    hub: "/developer-tools",
    title: "Hash Generator - MD5, SHA-256, SHA-512 Online | BeYourTools",
    metaDescription:
      "Free hash generator: MD5, SHA-1, SHA-256, SHA-384, SHA-512 for text or files. Web Crypto for SHA, computed locally - nothing uploaded.",
    tagline:
      "Verify a download or fingerprint a string - hash text or whole files with five algorithms, all computed on your device.",
    keywords: ["hash generator", "md5 generator", "sha256 online", "sha512 hash", "file hash checker", "checksum calculator"],
    howTo: [
      { title: "Enter text or drop a file", text: "Type/paste text, or drop a file to hash its exact bytes." },
      { title: "Hashes compute instantly", text: "All five algorithms run at once - MD5, SHA-1, SHA-256, SHA-384, SHA-512." },
      { title: "Compare or copy", text: "Toggle uppercase for legacy systems, copy any hash with one click." },
    ],
    features: [
      "MD5, SHA-1, SHA-256, SHA-384, SHA-512",
      "Text and file input",
      "Verify against an expected checksum",
      "Web Crypto for the SHA family",
      "Uppercase toggle",
      "Per-hash copy buttons",
      "Files hashed locally - never uploaded",
    ],
    faqs: [
      { question: "Which hash should I use?", answer: "For security (passwords, signatures): SHA-256 or SHA-512. For checksums and legacy compatibility: MD5 or SHA-1 are fine for non-adversarial integrity checks, but both are broken against attackers - never use them for passwords or signatures." },
      { question: "Why isn't there SHA-3?", answer: "Browsers' Web Crypto API doesn't include SHA-3, and this tool only uses built-in crypto (plus a compact audited MD5 implementation) so it works fully offline. SHA-256/512 cover the same use cases." },
      { question: "Can I hash a large file?", answer: "Yes - files are streamed through the hash in chunks, so multi-gigabyte files work without loading everything into memory. It just takes a little longer." },
      { question: "How do I verify a downloaded file?", answer: "Download pages usually publish a SHA-256 checksum next to the file. Hash your downloaded file here, paste the published checksum into the 'Expected hash' box, and the tool tells you instantly whether they match - across all five algorithms at once." },
      { question: "What does a checksum mismatch mean?", answer: "The file you have is byte-for-byte different from the one the publisher checksummed. Re-download it; if it still mismatches, don't run or install it - it may be corrupted or tampered with." },
      { question: "Is hashing the same as encryption?", answer: "No. Hashing is one-way: you can't get the original back from a hash. That's what makes hashes useful for verification and (with proper salting) password storage." },
      { question: "Are my files uploaded to compute the hash?", answer: "No. Hashing runs entirely in your browser - for files, the bytes are read locally and only the digest is ever displayed." },
    ],
    related: ["password-generator", "uuid-generator", "base64", "timestamp-converter"],
  },
  {
    slug: "timestamp-converter",
    name: "Timestamp Converter",
    description: "Convert Unix timestamps (seconds/ms auto-detect) to dates and back, UTC/local, relative time.",
    category: "Developer Tools",
    hub: "/developer-tools",
    title: "Timestamp Converter - Unix Epoch Time to Date | BeYourTools",
    metaDescription:
      "Free Unix timestamp converter: epoch seconds or milliseconds to a readable date (UTC, local, ISO 8601, relative time) and back. Auto-detect, no sign-up.",
    tagline:
      "Staring at 1729185600 and wondering when that was? Convert Unix timestamps to readable dates, or dates back to timestamps. It is the tool for API debugging, log timestamps, JWT expiry values, and database rows that store time as a single number.",
    keywords: ["timestamp converter", "unix timestamp to date", "epoch converter", "unix time converter", "datetime to timestamp", "epoch time converter", "epoch to date", "unix time now", "convert timestamp to date"],
    howTo: [
      { title: "Paste a timestamp", text: "Seconds or milliseconds - the tool auto-detects which (10 vs 13 digits)." },
      { title: "Read the date", text: "See the full date in your local timezone and in UTC, plus ISO 8601 and relative time like '3 hours ago' - every format at once, ready to copy into code or a message." },
      { title: "Or go the other way", text: "Pick a date/time to get its Unix timestamp in both precisions." },
      { title: "Use 'Now'", text: "One click fills in the current timestamp." },
    ],
    features: [
      "Seconds/milliseconds auto-detect",
      "Local timezone and UTC display",
      "Relative time ('in 2 days', '3 hours ago')",
      "ISO 8601 output for APIs and logs",
      "Named timezone picker (New York, London, Karachi and more)",
      "Date picker for reverse conversion",
      "'Now' button for current timestamp",
      "Copy any value in one click",
    ],
    faqs: [
      { question: "How do I tell seconds from milliseconds?", answer: "Count the digits: 10 digits is seconds (until the year 2286), 13 digits is milliseconds. The tool checks the magnitude automatically, so you can paste either." },
      { question: "What timezone are results shown in?", answer: "Both: your browser's local timezone and UTC. Toggle between them - servers and logs usually want UTC, humans usually want local." },
      { question: "What is the Year 2038 problem?", answer: "32-bit systems store Unix time in a signed 32-bit integer, which overflows on 19 January 2038. Modern 64-bit systems and JavaScript (which uses milliseconds as floats) are unaffected." },
      { question: "Why do APIs use Unix timestamps?", answer: "A single number is unambiguous: no timezone confusion, no format debates (MM/DD vs DD/MM), and trivial to compare or sort. This tool translates them back into human terms." },
      { question: "What is 1700000000 in normal time?", answer: "Tuesday, 14 November 2023, 22:13:20 UTC. Paste it into the converter to see the same moment in your own timezone, plus its ISO 8601 form (2023-11-14T22:13:20.000Z) and how long ago it was." },
      { question: "How do I convert a Unix timestamp in code?", answer: "In JavaScript: new Date(1700000000 * 1000) for seconds, or new Date(1700000000000) for milliseconds. In Python: datetime.fromtimestamp(1700000000, tz=timezone.utc). To get the current timestamp: Math.floor(Date.now() / 1000) in JavaScript, or int(time.time()) in Python." },
      { question: "Do Unix timestamps include leap seconds?", answer: "No. Unix time counts every day as exactly 86,400 seconds and ignores leap seconds, which keeps the arithmetic simple: a timestamp plus a number of seconds always lands on a predictable moment." },
      { question: "Can a timestamp be negative?", answer: "Yes. A negative timestamp is a moment before 1 January 1970: -86400 is exactly one day before the epoch, 31 December 1969, 00:00:00 UTC." },
    ],
    related: ["uuid-generator", "hash-generator", "json-formatter", "regex-tester"],
  },
  // ══════════════════════════ CALCULATORS ══════════════════════════
  {
    slug: "percentage-calculator",
    name: "Percentage Calculator",
    description: "X% of Y, X is what % of Y, and percentage increase/decrease - three modes.",
    category: "Calculators",
    hub: "/calculators",
    title: "Percentage Calculator - % of, Percent Change | BeYourTools",
    metaDescription:
      "Free percentage calculator: X% of Y, X is what percent of Y, and percentage increase/decrease. Instant answers, no sign-up.",
    tagline:
      "Tips, discounts, markups, exam scores - five little modes that answer every 'what percent…?' question, each with step-by-step working.",
    keywords: ["percentage calculator", "percent of calculator", "percentage increase calculator", "what percent of", "percent change calculator"],
    howTo: [
      { title: "Pick a mode", text: "'X% of Y' for discounts and tips, 'X is what % of Y' for scores and shares, 'Change' for growth or decline." },
      { title: "Enter the numbers", text: "Type the two values - results update as you type." },
      { title: "Read the answer", text: "Get the result plus the formula used, so you can double-check the math." },
    ],
    features: [
      "Five modes: of / is-what-%-of / change / increase-decrease / difference",
      "Live results as you type",
      "Step-by-step working shown under every answer",
      "Increase or decrease a value by a percentage",
      "Symmetric percentage-difference mode",
      "Handles negative results and edge cases",
      "Decimal-friendly",
    ],
    faqs: [
      { question: "How do I calculate a 20% tip?", answer: "Use 'X% of Y': X = 20, Y = your bill. The tool shows the tip amount - add it to the bill for the total. Same mode works for discounts: a 20% discount means you pay 80%." },
      { question: "How do I calculate a sale price after a discount?", answer: "Use the 'Increase / decrease by %' mode: X = the original price, Y = the discount percent, direction = Decrease. Example: $100 decreased by 20% = $80, with each step of the arithmetic shown." },
      { question: "What's the difference between percent change and percentage points?", answer: "Going from 20% to 25% is a 5 percentage-point increase but a 25% relative increase. The Change mode computes the relative change: (new − old) / old × 100." },
      { question: "What is the % difference mode for?", answer: "Percentage difference compares two numbers symmetrically using their average as the base, so swapping the values gives the same answer. Use it when neither value is clearly the 'old' one - for example, comparing two quotes or two test scores." },
      { question: "How do I find what percent one number is of another?", answer: "Use the second mode: e.g. 45 is what % of 60? Divide 45 by 60 and multiply by 100 = 75%. Handy for test scores and completion rates." },
      { question: "Can it handle a decrease, like a price drop?", answer: "Yes - the Change mode accepts a new value lower than the old one and reports a negative percentage, e.g. −30%. For applying a decrease to get a final price, use the Increase / decrease mode instead." },
    ],
    related: ["bmi-calculator", "age-calculator", "discount-calculator", "loan-payment-calculator"],
  },
  {
    slug: "bmi-calculator",
    name: "BMI Calculator",
    description: "Body Mass Index with metric/imperial toggle, category and healthy range indicator.",
    category: "Calculators",
    hub: "/calculators",
    title: "BMI Calculator - Body Mass Index & Healthy Weight Range | BeYourTools",
    metaDescription:
      "Free BMI calculator with metric/imperial toggle. See your BMI, WHO category and healthy weight range, plus how much to gain or lose to reach it.",
    tagline:
      "One number that puts your weight in context - with the healthy range for your height, not just a label. For example, 70 kg at 1.75 m gives a BMI of 22.9, comfortably inside the healthy band.",
    keywords: ["bmi calculator", "body mass index calculator", "calculate bmi", "bmi chart", "healthy bmi range", "bmi calculator kg", "healthy weight calculator", "what is my bmi", "bmi calculator adults"],
    howTo: [
      { title: "Choose units", text: "Metric (kg/cm) or imperial (lb/ft/in) - switch anytime." },
      { title: "Enter height and weight", text: "Type your measurements; the result updates instantly." },
      { title: "Read your result", text: "See your BMI value, its category, and the healthy weight range for your height." },
      { title: "See the distance to healthy", text: "If you sit outside the healthy band, the tool tells you exactly how many kilos or pounds to gain or lose to get back inside it." },
    ],
    features: [
      "Metric and imperial units",
      "Instant BMI with category",
      "Healthy weight range for your height",
      "Weight to gain or lose to reach the healthy range",
      "Visual gauge indicator",
      "No data stored - fully private",
    ],
    faqs: [
      { question: "How is BMI calculated?", answer: "BMI = weight (kg) ÷ height (m)². In imperial units that's 703 × weight (lb) ÷ height (in)². The tool does both conversions for you." },
      { question: "What do the BMI categories mean?", answer: "Under 18.5 is underweight, 18.5–24.9 healthy, 25–29.9 overweight, 30+ obese (WHO cutoffs). They're population-level screening bands, not diagnoses." },
      { question: "Is BMI accurate for athletes?", answer: "Not always - BMI can't tell muscle from fat, so very muscular people can score 'overweight' while being lean. Treat it as a rough screening tool, not a verdict; waist circumference and body-fat estimates add context." },
      { question: "What is the healthy weight range shown?", answer: "It's the weight range that would put your BMI between 18.5 and 24.9 at your height - a concrete target band rather than a single ideal number." },
      { question: "Is my health data stored?", answer: "No. Everything is computed in your browser and nothing is recorded or transmitted." },
      { question: "What is a good BMI?", answer: "For most adults, 18.5 to 24.9 is the healthy band. Population studies tend to show the lowest risk around 20 to 23, but BMI is a screening number, not a health verdict: age, muscle, and ethnicity all shift what it means for one person." },
      { question: "How much weight do I need to lose to reach a healthy BMI?", answer: "Enter your height and current weight and the tool shows it directly: the kilos or pounds between your weight and the top of your healthy range (BMI 24.9 at your height). It is a target band, not a deadline, so treat it as a direction rather than a prescription." },
      { question: "Does BMI work for children?", answer: "No, not with adult cutoffs. Children and teenagers are assessed against age-and-sex percentile charts, because a healthy BMI changes as they grow. This calculator uses the adult WHO bands, so it is for adults only." },
      { question: "Why does height matter so much in BMI?", answer: "Because height is squared in the formula. A small height difference changes the result more than the same difference in weight would, which is why entering height accurately matters most." },
    ],
    related: ["age-calculator", "percentage-calculator", "discount-calculator"],
  },
  {
    slug: "age-calculator",
    name: "Age Calculator",
    description: "Age in years/months/days from date of birth, totals, weekday born, next birthday countdown.",
    category: "Calculators",
    hub: "/calculators",
    title: "Age Calculator - How Old Am I? | BeYourTools",
    metaDescription:
      "Free age calculator: exact age in years, months and days, total months/weeks/days, day of the week you were born, and next birthday countdown.",
    tagline:
      "More than just a number - your exact age down to the day, plus the fun stats around it.",
    keywords: ["age calculator", "how old am i", "calculate age from date of birth", "birthday countdown", "age in days calculator"],
    howTo: [
      { title: "Enter your date of birth", text: "Pick the date from the calendar picker or type it." },
      { title: "See your exact age", text: "Years, months and days as of today - computed precisely, leap years included." },
      { title: "Explore the extras", text: "Total months, weeks, days and hours lived, the weekday you were born, and a live countdown to your next birthday." },
    ],
    features: [
      "Exact years / months / days",
      "Total months, weeks, days, hours",
      "Day of the week born",
      "Next birthday countdown",
      "Leap-year-correct math",
      "Optional 'age at date' comparison",
    ],
    faqs: [
      { question: "How is the exact age computed?", answer: "By calendar math, not division: full years first, then remaining months, then days - with leap years handled by the real calendar. That's why it's exact, unlike dividing day counts by 365." },
      { question: "What day of the week was I born?", answer: "Enter your birth date and the tool shows it - a fun one for birthday trivia and party planning." },
      { question: "Can I calculate age at a specific date?", answer: "Yes - set a custom 'as of' date to find someone's age on a past or future date, useful for eligibility cutoffs and anniversaries." },
      { question: "Why does the next-birthday countdown matter?", answer: "It doesn't, really - but it's satisfying to watch. The countdown ticks live down to your next birthday." },
      { question: "What is my age in decimal years?", answer: "Your decimal age is your total days lived divided by 365.2425, the average length of a Gregorian year, shown to two decimal places. For example, someone born on January 1, 2000 is 26.92 years old on December 2, 2026, after living 9,832 days. It is the same age as the years, months, and days figure, written as one number, which is handy for forms and spreadsheets that ask for age as a decimal." },
      { question: "What zodiac sign, Chinese zodiac, and birthstone does the tool show?", answer: "Your Western zodiac sign comes from your birth month and day: Aries starts March 21, Taurus April 20, Gemini May 21, Cancer June 21, Leo July 23, Virgo August 23, Libra September 23, Scorpio October 23, Sagittarius November 22, Capricorn December 22, Aquarius January 20, and Pisces February 19. Your Chinese zodiac animal comes from your birth year: 2024 was the Year of the Dragon, so 2000 is also Dragon and 1997 is Ox. Your birthstone comes from your birth month: January is Garnet and December is Turquoise, for example. Someone born on January 1, 2000 is a Capricorn, a Dragon, with Garnet as the birthstone. One caution: the Chinese animal is worked out from the birth year alone, so a January or February birthday near Chinese New Year can fall under the previous animal." },
      { question: "What are my half-birthday and my 10,000th day?", answer: "Your half-birthday is your birth date plus six months, celebrated every year. Your 10,000th day is your birth date plus 10,000 days, which lands at about 27.38 years old. For example, someone born on January 1, 2000 has a half-birthday on July 1, 2000 and reaches the 10,000th day on Wednesday, May 19, 2027, which is 168 days after December 2, 2026. The tool also shows how many leap days you have lived: 7 for that same birth date." },
    ],
    related: ["bmi-calculator", "percentage-calculator", "timestamp-converter"],
  },
  {
    slug: "unit-converter",
    name: "Unit Converter",
    description:
      "Convert length, weight, temperature, area, volume, speed, time, angle, power, data, pressure and energy between metric and imperial units.",
    category: "Calculators",
    hub: "/calculators",
    title: "Unit Converter - Length, Weight, Temperature & More | BeYourTools",
    metaDescription:
      "Free unit converter: length, weight, temperature, area, volume, speed, time, angle, power and data. Metric to imperial conversions with instant results, all in your browser.",
    tagline:
      "Need 5 miles in kilometers or 350°F in Celsius? Pick a category, enter a value, and get the answer instantly.",
    keywords: [
      "unit converter",
      "length converter",
      "weight converter",
      "temperature converter",
      "metric to imperial",
      "km to miles",
      "celsius to fahrenheit",
      "area converter",
      "time converter",
      "angle converter",
    ],
    howTo: [
      { title: "Pick a category", text: "Choose length, weight, temperature, area, volume, speed, time, angle, power, data, pressure or energy." },
      { title: "Enter your value", text: "Type the number you want to convert." },
      { title: "Choose the units", text: "Set the unit you are converting from and the unit you want to convert to." },
      { title: "Read the result", text: "The converted value appears instantly, with common equivalents listed below. Set the decimal places and copy the result in one click." },
    ],
    features: [
      "12 categories: length, weight, temperature, area, volume, speed, data, pressure, energy, time, angle and power",
      "Metric and imperial units side by side, including stones and nautical miles",
      "Correct temperature math for °C, °F and Kelvin",
      "Common equivalents shown with every result",
      "Swap units with one click",
      "Decimal-places control (0-6) and one-click Copy result",
      "Runs fully in your browser - no sign-up",
    ],
    faqs: [
      {
        question: "How accurate are the conversions?",
        answer:
          "Exact, within normal floating-point rounding. Length, weight, area, volume and speed use standard conversion factors, and temperature uses the correct formulas (not factors) for Celsius, Fahrenheit and Kelvin.",
      },
      {
        question: "Why does temperature need special formulas?",
        answer:
          "Most units convert with a simple multiplier, but temperature scales have different zero points. Converting °F to °C needs (°F - 32) × 5/9, not a plain factor - this tool handles that automatically.",
      },
      {
        question: "Can I convert cooking measurements?",
        answer:
          "Yes. The volume category includes cups, tablespoons, teaspoons, fluid ounces, milliliters and liters, which covers most cooking conversions.",
      },
      {
        question: "Can I control how many decimal places are shown?",
        answer:
          "Yes. Use the Decimal places control under the result to show anywhere from 0 to 6 decimal places. The setting only changes how the answer is displayed - the conversion itself is always calculated at full precision.",
      },
      {
        question: "Can I copy the converted result?",
        answer:
          "Yes. Press Copy result under the answer to copy the value and unit to your clipboard, ready to paste into a document, spreadsheet or message.",
      },
      {
        question: "Does the converter work offline?",
        answer:
          "Once the page has loaded, yes. All math runs in your browser, so no internet connection is needed after that.",
      },
      {
        question: "Is the unit converter free?",
        answer: "Yes - unlimited conversions, no sign-up, no ads on the tool itself.",
      },
    ],
    related: ["percentage-calculator", "bmi-calculator", "age-calculator"],
  },
  {
    slug: "text-to-speech",
    name: "Text to Speech",
    description:
      "Turn text into natural-sounding speech with voice, rate and pitch controls - plus word highlighting synced to playback, text file import and custom pronunciation fixes, right in your browser.",
    category: "Text Tools",
    hub: "/text-tools",
    title: "Text to Speech - Free Online TTS Reader | BeYourTools",
    metaDescription:
      "Free text to speech reader: paste text, pick a voice, and listen. Adjust rate and pitch, play, pause and stop - everything runs in your browser.",
    tagline:
      "Paste any text, pick a voice, and listen - with each spoken word highlighted as it plays. Proofread drafts, read articles hands-free, fix tricky pronunciations, or import a text file to listen to a whole document.",
    keywords: [
      "text to speech",
      "tts online",
      "text reader",
      "speak text aloud",
      "voice reader",
      "read my text",
    ],
    howTo: [
      { title: "Paste your text", text: "Drop in an article, a draft, or anything you want read aloud." },
      { title: "Pick a voice", text: "Choose from the voices installed on your device, often several languages." },
      { title: "Tune rate and pitch", text: "Slide the controls until the voice sounds right for your text." },
      { title: "Press play", text: "Listen with play, pause and stop controls. Your text stays on your device." },
    ],
    features: [
      "Uses your device's built-in voices - no downloads",
      "Word-by-word highlighting synced to playback",
      "Voice picker with automatic loading",
      "Speed and pitch sliders for full control",
      "Play, pause, resume and stop controls",
      "Import text from .txt files",
      "Pronunciation fixes for names and jargon",
      "Long text split into chunks so nothing is cut off",
      "Word count shown as you type",
      "100% private - text never leaves your browser",
    ],
    faqs: [
      {
        question: "Which voices are available?",
        answer:
          "The tool uses the speech voices installed on your device and browser. Chrome on desktop usually offers several English voices plus others; phones often include system voices for multiple languages. If the list looks empty, wait a moment - some browsers load voices a few seconds after the page opens.",
      },
      {
        question: "Why does it sound robotic?",
        answer:
          "Quality depends on the voice your system provides. Newer operating systems ship much better neural-sounding voices. Try a different voice from the list, and slow the rate slightly - slower speech often sounds more natural.",
      },
      {
        question: "Can I download the audio?",
        answer:
          "Not with this tool. It plays speech through your device's speakers in real time. It is made for listening and proofreading, not for generating audio files.",
      },
      {
        question: "Is there a text length limit?",
        answer:
          "Browsers can cut off very long passages, so the tool reads up to about 5,000 characters at a time and automatically splits it into sentence-sized chunks that play back to back. For longer documents, read them in sections.",
      },
      {
        question: "How does the word highlighting work?",
        answer:
          "While the voice reads, the current word is highlighted in the reading view, which scrolls to follow along. It is useful for proofreading, language learning, and helping young readers follow a story.",
      },
      {
        question: "Can I fix how it pronounces a name or acronym?",
        answer:
          "Yes. Open Pronunciation fixes and add pairs like GIF -> jif or SQL -> sequel. Each fix replaces the whole word before speaking, and your list is remembered in this browser only.",
      },
      {
        question: "Does my text get sent to a server?",
        answer:
          "No. Speech is generated by your device's built-in speech engine. Your text and your pronunciation fixes never leave your browser.",
      },
      {
        question: "Can Text to Speech read a guided meditation script?",
        answer:
          "Yes. Paste a short script of up to 5,000 characters, about 800 words or roughly five minutes of spoken guidance, pick a voice installed on your device, and let the browser read it aloud. Slow the rate slightly for a calmer read. It is not a guided meditation library, and it will sound like a device reading text rather than a teacher, but for a script you wrote yourself it works. Our blog guide How a Meditation Timer Works explains what a meditation timer does and how to time a sit.",
      },
      {
        question: "Can I fix how it pronounces Sanskrit or Pali words?",
        answer:
          "Yes. Open Pronunciation fixes and add a pair such as metta -> met-tah, and the tool replaces the whole word before speaking. Each fix is saved in this browser only, so the same word is spoken the same way every time you read a script here.",
      },
      {
        question: "Which voice sounds calmest for a guided script?",
        answer:
          "It depends on the voices installed on your device, so try the list and listen to a few seconds of each. As a rule, slow the rate slightly and lower the pitch a little: slower speech sounds more natural and less rushed. The word highlighting in the reading view follows along while it reads, which helps when you are reading with your eyes open rather than listening with them closed.",
      },
    ],
    related: ["word-counter", "case-converter", "audio-recorder"],
  },
  {
    slug: "stopwatch",
    name: "Stopwatch",
    description:
      "Free online stopwatch with millisecond display, lap times, plus a countdown timer mode.",
    category: "Calculators",
    hub: "/calculators",
    title: "Stopwatch & Countdown Timer - Free Online | BeYourTools",
    metaDescription:
      "Free online stopwatch with millisecond display and lap times, plus a countdown timer with an alarm. Runs in your browser - no sign-up.",
    tagline:
      "Time workouts, speeches or dinner with millisecond display. Lap splits, a countdown mode, and zero downloads.",
    keywords: [
      "stopwatch",
      "online stopwatch",
      "countdown timer",
      "timer online",
      "lap timer",
      "millisecond stopwatch",
    ],
    howTo: [
      { title: "Choose a mode", text: "Pick Stopwatch to count up, or Timer to count down from a set time." },
      { title: "Start timing", text: "Hit start - the display updates about 30 times a second." },
      { title: "Record laps", text: "In stopwatch mode, press Lap to capture splits with per-lap deltas." },
      { title: "Reset when done", text: "Stop and reset to clear the display and the lap list." },
    ],
    features: [
      "Millisecond display",
      "Lap times with per-lap deltas",
      "Countdown timer with sound alert",
      "Keyboard shortcuts (space to start/stop)",
      "Pause and resume without losing time",
      "Works in a background tab",
    ],
    faqs: [
      {
        question: "How accurate is the stopwatch?",
        answer:
          "The display updates roughly every 31 milliseconds, and elapsed time is measured against the system clock, so pausing, switching tabs, or a busy browser does not skew the result. It is accurate enough for workouts, cooking and presentations, though not for certified sports timing.",
      },
      {
        question: "What is the difference between lap and split times?",
        answer:
          "The lap list shows both: each lap's own duration and the total elapsed time when that lap ended. The delta tells you whether the latest lap was faster or slower than the one before it.",
      },
      {
        question: "Does the timer sound an alarm?",
        answer:
          "Yes. When the countdown reaches zero, the tool plays a short beep and shows a 'time's up' banner. Keep the tab open and your volume up so you hear it.",
      },
      {
        question: "Will it keep running if I switch tabs?",
        answer:
          "Yes. Time is calculated from the system clock rather than counting ticks, so switching tabs or minimizing the window does not affect accuracy.",
      },
      {
        question: "Can I download my lap times as a CSV?",
        answer:
          "Yes. Press Download laps CSV to save a file named stopwatch-laps.csv with one row per lap: the lap number, the lap time, and the total elapsed time. The header row reads Lap, Lap time, Total. Copy laps gives the same table as tab-separated text, ready to paste into a spreadsheet. The tool shows your average lap as soon as you have one lap, and adds the fastest and slowest laps once you have two or more. For example, laps of 60, 62, and 58 seconds average exactly 60 seconds, shown as 01:00.000.",
      },
      {
        question: "What countdown presets are there, and how long can a countdown run?",
        answer:
          "The Quick set buttons give you 1 minute, 5 minutes, 10 minutes, and 25 minutes for Pomodoro. The countdown starts at 5 minutes by default, and you can also type your own hours, minutes, and seconds, up to 99 hours, 59 minutes, and 59 seconds. The 25 minute Pomodoro button is a single 25 minute countdown: it does not run a break afterwards and does not repeat on its own.",
      },
      {
        question: "What keyboard shortcuts work, and can I use fullscreen?",
        answer:
          "Space starts and pauses, L records a lap in stopwatch mode, R resets, and F switches the timer card to fullscreen. Press Escape to leave fullscreen. Shortcuts are ignored while you are typing in a field, so they never fire while you set a countdown time. While the timer runs, the live time also shows in the browser tab title, so you can see it with the tab in the background.",
      },
      {
        question: "Can I use the Stopwatch as a meditation timer?",
        answer:
          "Yes, for the timing part. For an open-ended sit, start the stopwatch, close your eyes, and sit until you decide to stop. For a fixed length, use the countdown presets of 1, 5, 10 or 25 minutes, or type any length up to 99 hours, 59 minutes and 59 seconds. There are no bell sounds and no ambient sounds, so it is a plain, accurate timer rather than a meditation timer. Our blog guide How a Meditation Timer Works explains interval bells, ambient sounds and streaks in detail.",
      },
      {
        question: "Can I mark intervals during a sit?",
        answer:
          "Yes, by hand. Press L, or tap the Lap button, whenever you want a marker, and the lap list shows each lap's own time and the total elapsed time when that lap ended. Download laps CSV saves the list as stopwatch-laps.csv. There is no automatic interval bell, so the laps only appear when you record them, which means opening your eyes to press the key.",
      },
      {
        question: "Can I meditate with my eyes closed and still know when time is up?",
        answer:
          "Yes, with the countdown. Set a countdown length, press start, and close your eyes: when it reaches zero, the tool plays a short beep and shows a time's up banner. Keep the tab open and your volume up so you hear it. The stopwatch mode has no end bell, so it will keep counting until you stop it.",
      },
    ],
    related: ["age-calculator", "percentage-calculator", "bmi-calculator"],
  },
  {
    slug: "markdown-previewer",
    name: "Markdown Previewer",
    description:
      "Write Markdown and see a live preview side by side, with safe rendering in your browser.",
    category: "Developer Tools",
    hub: "/developer-tools",
    title: "Markdown Previewer - Live Editor Online | BeYourTools",
    metaDescription:
      "Free Markdown previewer: type on the left, see formatted output on the right. Headings, lists, code blocks, tables, links and more - rendered safely in your browser.",
    tagline:
      "Type Markdown on the left, watch formatted output on the right. Headings, lists, code, tables and more.",
    keywords: [
      "markdown previewer",
      "markdown editor",
      "markdown live preview",
      "md to html",
      "markdown viewer",
      "markdown tester",
    ],
    howTo: [
      { title: "Type Markdown", text: "Write in the left panel - or load the sample to see what is supported." },
      { title: "Watch the preview", text: "The right panel renders your formatting live as you type." },
      { title: "Copy or clear", text: "Use the toolbar buttons to copy your Markdown or start fresh." },
    ],
    features: [
      "Live side-by-side preview",
      "Headings, bold, italic, strikethrough",
      "Code blocks and inline code",
      "Lists, blockquotes and tables",
      "Links rendered as clickable links",
      "Safe rendering - raw HTML is escaped, never executed",
    ],
    faqs: [
      {
        question: "Is my Markdown sent to a server?",
        answer:
          "No. Rendering happens entirely in your browser with a small built-in parser. Nothing you type leaves your device.",
      },
      {
        question: "Why is my HTML shown as text instead of rendering?",
        answer:
          "That is deliberate. The previewer escapes raw HTML so pasted content can never run scripts or break the page. It is a safety feature, not a bug.",
      },
      {
        question: "Which Markdown features are supported?",
        answer:
          "Headings, bold, italic, strikethrough, inline code, fenced code blocks, links, images, unordered and ordered lists (including nested lists and task-list checkboxes), blockquotes, horizontal rules, simple tables and footnotes.",
      },
      {
        question: "Can I export the preview?",
        answer:
          "You can copy your Markdown source or the rendered HTML with the toolbar buttons, or download either as a .md or .html file. To keep the rendered look, print the page to PDF from your browser's print dialog.",
      },
    ],
    related: ["json-formatter", "regex-tester", "base64", "url-encoder-decoder"],
  },

  // ══════════════════════ POMODORO TIMER ══════════════════════
  {
    slug: "pomodoro-timer",
    name: "Pomodoro Timer",
    description:
      "A Pomodoro focus timer with customizable session lengths, cycle tracking, a built-in task list and an end-of-session beep.",
    category: "Calculators",
    hub: "/calculators",
    title: "Pomodoro Timer - 25 Minute Focus Timer & Study Timer | BeYourTools",
    metaDescription:
      "Free Pomodoro timer: 25-minute focus sessions, 5-minute breaks, long break after 4 cycles, task list and tab countdown. Custom lengths, no sign-up.",
    tagline:
      "Work in focused bursts and rest properly. Set your session lengths, press start, and let the timer count your cycles while you check off tasks. The classic rhythm is 25 minutes of focus, 5 minutes of rest, and a longer break after four rounds.",
    keywords: [
      "pomodoro timer",
      "focus timer",
      "pomodoro technique",
      "productivity timer",
      "study timer",
      "work timer",
      "25 minute timer",
      "online pomodoro timer",
      "25 5 timer",
      "pomodoro timer for studying",
      "focus timer online",
    ],
    howTo: [
      { title: "Set your durations", text: "Pick focus, short-break and long-break lengths, plus how many focus sessions run before a long break. The defaults are the classic 25 / 5 / 15." },
      { title: "Add your tasks", text: "Type tasks into the list and tick them off as you finish. Everything is saved on your device automatically." },
      { title: "Start a session", text: "Press start and get to work on one task only. The remaining time shows in the browser tab title, so you can glance at it from any tab." },
      { title: "Rest when it beeps", text: "A short beep marks the end of each session, and the timer moves you into the right break automatically. Step away from the screen during breaks: that is when the technique actually restores focus." },
    ],
    features: [
      "Focus, short-break and long-break modes with custom lengths",
      "Cycle counter showing completed Pomodoros",
      "Task list with check-off, delete and automatic saving",
      "Live countdown in the browser tab title",
      "Optional end-of-session beep generated with Web Audio",
      "Automatic switching between focus and break sessions",
      "Pause and resume without losing your place",
    ],
    faqs: [
      {
        question: "What is the Pomodoro Technique?",
        answer: "It is a time-management method: work in focused 25-minute sessions (Pomodoros), take a 5-minute break, and after four sessions take a longer 15 to 30 minute break. The structure fights fatigue and makes big tasks feel manageable.",
      },
      {
        question: "Why 25 minutes?",
        answer: "Twenty-five minutes is long enough to get into a flow state but short enough that your attention rarely collapses first. If your work needs longer stretches, raise the focus length in the settings. The technique still works.",
      },
      {
        question: "Does the timer keep running if I switch tabs?",
        answer: "Yes. The timer is anchored to the clock time it should finish, not to a per-second counter, so it stays accurate even when the tab is in the background or your laptop sleeps briefly.",
      },
      {
        question: "Where are my tasks stored?",
        answer: "In your browser's local storage, on your device only. They are never uploaded anywhere, so they persist between visits on the same browser but cannot follow you to another device.",
      },
      {
        question: "Can I change durations in the middle of a session?",
        answer: "Yes. If the timer is not running, the current session resets to the new length immediately. If it is running, the new lengths apply from the next session.",
      },
      {
        question: "Who invented the Pomodoro Technique?",
        answer: "Francesco Cirillo, a student in the late 1980s, who timed his study sessions with a tomato-shaped kitchen timer. Pomodoro is Italian for tomato, and the name stuck to the whole method.",
      },
      {
        question: "What if I get interrupted mid-session?",
        answer: "Press Pause, deal with the interruption, then Resume: the timer keeps your place. If the interruption ends the session for good, press Reset and start fresh rather than counting a broken session as a completed Pomodoro.",
      },
      {
        question: "Can I use longer sessions, like 50 minutes of focus and 10 minutes of rest?",
        answer: "Yes. The 25/5 rhythm is the classic starting point, but the technique works at other lengths too. Set focus to 50 and short break to 10 in the settings; many people prefer longer blocks for writing and coding, and shorter ones for revision.",
      },
      {
        question: "What should I do during a break?",
        answer: "Step away from the screen: stand up, stretch, get water, look out of the window. Breaks spent scrolling through feeds do not restore attention nearly as well, which is the whole point of the pause.",
      },
      {
        question: "Can I use the Pomodoro Timer for meditation?",
        answer: "Yes, for the timing part. Set the focus length to the length of your sit, from 1 to 180 minutes, and the timer beeps when the time is up. It has no interval bells, no ambient sounds, no bell sounds and no streak count, so it times a sit correctly without being a meditation timer. Our blog guide How a Meditation Timer Works explains interval bells, ambient sounds and streaks in detail, and how to set this timer up for a sit.",
      },
      {
        question: "Does the timer play a bell or a beep?",
        answer: "A short beep, generated with Web Audio, not a singing bowl or a gong. You can turn the beep off in the settings if you would rather watch the countdown yourself, but for a sit with your eyes closed, leave it on and keep your volume up, because the beep is the only sound that marks the end of the session.",
      },
      {
        question: "Does the Pomodoro Timer track a meditation streak?",
        answer: "No. It counts completed focus sessions as Pomodoro cycles and saves your task list, but it has no streak count and no daily log. If you want to track consecutive days of sitting, keep a simple note of each day you sit, because the timer itself will not remember it for you.",
      },
    ],
    related: ["percentage-calculator", "age-calculator", "word-counter", "timestamp-converter"],
  },
  // ══════════════════════ RANDOM NUMBER GENERATOR ══════════════════════
  {
    slug: "random-number-generator",
    name: "Random Number Generator",
    description:
      "Generate random numbers in any range with crypto-grade randomness. Set the count, allow or block duplicates, and sort the results.",
    category: "Calculators",
    hub: "/calculators",
    title: "Random Number Generator - Fair Picks, No Duplicates | BeYourTools",
    metaDescription:
      "Free random number generator with crypto-grade randomness: any range, up to 1,000 numbers, no-duplicates mode for raffles, sorted results. In your browser.",
    tagline:
      "Need a fair pick? Set a range, draw as many numbers as you want, and know every result comes from your browser's cryptographic random source. It is built for raffle draws, lottery-style picks, classroom sampling, and any draw where repeats would be unfair.",
    keywords: [
      "random number generator",
      "random number picker",
      "secure random number",
      "random integer generator",
      "raffle number picker",
      "random draw tool",
      "number picker wheel",
      "crypto random",
      "random number 1-100",
      "lottery number picker",
      "random picker no repeats",
    ],
    howTo: [
      { title: "Set the range", text: "Enter a minimum and maximum. Both ends are included, so 1 to 100 can return 1 or 100." },
      { title: "Choose how many", text: "Type how many numbers to draw. Each one is generated independently." },
      { title: "Pick your options", text: "Turn off duplicates for draws with no repeats, and turn on sorting for an ordered list." },
      { title: "Draw and copy", text: "Press Generate and copy the results with one click for pasting elsewhere." },
      { title: "Draw raffle winners", text: "Number the entries, turn duplicates off, and draw once. Agree on the settings before you draw and accept the first result: re-drawing until you like the answer is what makes a draw unfair." },
    ],
    features: [
      "Uses crypto.getRandomValues, never Math.random",
      "Any integer range, both endpoints included",
      "Optional no-duplicates mode for unique draws",
      "Optional ascending sort of results",
      "One-click copy of the full result list",
      "Draws up to 1,000 numbers per click",
      "Rejection sampling removes modulo bias",
    ],
    faqs: [
      {
        question: "How random is this really?",
        answer: "Every number comes from crypto.getRandomValues, the operating system's cryptographically secure random source, with rejection sampling to remove modulo bias. That is the same source used for password and key generation, far stronger than Math.random.",
      },
      {
        question: "What happens if I ask for more unique numbers than the range holds?",
        answer: "You get a clear message instead of bad output. For example, asking for 10 unique numbers between 1 and 5 is impossible, so the tool asks you to widen the range or allow duplicates.",
      },
      {
        question: "Can I use this for a raffle or giveaway?",
        answer: "For informal draws among friends, clubs or classrooms, yes. For regulated lotteries or gambling, no: those need certified, audited systems and often witnessed draws.",
      },
      {
        question: "How large a range can I use?",
        answer: "Any range that fits in a 32-bit integer, roughly from -2.1 billion to +2.1 billion. That covers practically any everyday need.",
      },
      {
        question: "Are the results sent anywhere?",
        answer: "No. Generation happens entirely in your browser. Nothing is logged, stored or transmitted.",
      },
      {
        question: "How do I shuffle numbers 1 to 10?",
        answer: "Set minimum 1, maximum 10, count 10, turn duplicates off, and leave sorting off. You get every number from 1 to 10 exactly once, in a random order: a shuffle, not a sorted list.",
      },
      {
        question: "Can I generate a random number between 1 and 100?",
        answer: "Yes. Set minimum 1 and maximum 100: both endpoints are included, so 1 and 100 can both come up, each with the same 1-in-100 chance. The same works for 1 to 10, 1 to 50, or any custom range.",
      },
      {
        question: "Is this fair enough for a raffle?",
        answer: "For informal draws among friends, clubs, or classrooms, yes: the numbers come from a cryptographic random source with no modulo bias, and no-duplicates mode draws without replacement, like balls from an urn. For regulated lotteries or gambling, no: those need certified, audited systems and often witnessed draws.",
      },
      {
        question: "Why does the tool refuse some no-duplicates draws?",
        answer: "Because they are impossible: you cannot draw 10 unique numbers from a range that holds only 5. The tool says so plainly instead of silently repeating numbers. Widen the range or lower the count and draw again.",
      },
    ],
    related: ["uuid-generator", "password-generator", "percentage-calculator", "hash-generator"],
  },
  // ══════════════════════ SCIENTIFIC CALCULATOR ══════════════════════
  {
    slug: "scientific-calculator",
    name: "Scientific Calculator",
    description:
      "A scientific calculator with trig, logarithms, powers, square root and constants, a real expression parser, calculation history and full keyboard support.",
    category: "Calculators",
    hub: "/calculators",
    title: "Scientific Calculator - Trig, Log, Powers & History | BeYourTools",
    metaDescription:
      "Free online scientific calculator: sin, cos, tan, log, ln, sqrt, cbrt, powers, factorial, pi and e, Ans key, history and keyboard support. Safe parser, no eval.",
    tagline:
      "Type or tap a full expression and get the answer instantly, with trig, logs, powers and constants, a history of everything you calculated, and proper order of operations. Try sin(30)+log(1000)*2^3 in DEG mode: it comes out as 24.5, because sin(30) is 0.5, log10(1000) is 3, and 2^3 is 8.",
    keywords: [
      "scientific calculator",
      "online calculator",
      "trig calculator",
      "log calculator",
      "square root calculator",
      "calculator with history",
      "exponent calculator",
      "math expression evaluator",
      "online calculator with trig",
      "calculator with ans key",
      "cube root calculator",
    ],
    howTo: [
      { title: "Type or click", text: "Enter an expression like sin(30)+2^3 with your keyboard, or build it with the button pad." },
      { title: "Use functions", text: "sin, cos, tan, log, ln, sqrt, factorial and the pi and e constants all work. Toggle degrees or radians for trig." },
      { title: "Press Enter or =", text: "The answer appears below the expression. Press Ans in the next calculation to reuse the last result." },
      { title: "Review history", text: "Every calculation is kept in the history list. Click any entry to reload it into the input." },
      { title: "Chain with Ans", text: "After a result, type Ans in the next expression to reuse it instead of retyping a long decimal." },
    ],
    features: [
      "Real tokenizer and parser, never eval()",
      "Trig, inverse trig, log, ln, powers, roots, factorial",
      "Square root and cube root (sqrt, cbrt)",
      "Pi and e constants plus implicit multiplication (2pi)",
      "Degrees and radians modes",
      "Ans key reuses the previous result",
      "Click any history entry to reuse it",
      "Plain-language errors (division by zero, bad domains)",
      "Full keyboard support including Backspace and Enter",
    ],
    faqs: [
      {
        question: "Is this calculator safe to use?",
        answer: "Yes. It parses your expression with a purpose-built tokenizer and grammar, so there is no eval or Function constructor that could run arbitrary code. What you type is treated purely as math.",
      },
      {
        question: "Degrees or radians?",
        answer: "Both. The DEG/RAD toggle switches how sin, cos and tan interpret their input. Inverse functions (asin, acos, atan) return angles in the currently selected unit.",
      },
      {
        question: "What does the % button do?",
        answer: "It is a postfix percent operator: 50% becomes 0.5. So 200+10% evaluates to 201, and 10% of 200 is written 200*10%.",
      },
      {
        question: "How is exponentiation handled?",
        answer: "The ^ operator is right-associative with higher precedence than multiplication, so 2^3^2 means 2^(3^2) = 512, matching standard math notation.",
      },
      {
        question: "What is the Ans key for?",
        answer: "Ans inserts the result of your last calculation. It is handy for chaining: compute a value, then use it in the next expression without retyping.",
      },
      {
        question: "What is the difference between log and ln?",
        answer: "log is the base-10 logarithm: log(1000) is 3, because 10^3 is 1000. ln is the natural logarithm, base e (about 2.71828): ln(e) is 1. Engineering and school problems usually want log; calculus and growth or decay problems usually want ln.",
      },
      {
        question: "How do I work out sin(30)+log(1000)*2^3?",
        answer: "Set DEG mode first, then type the whole expression. The parser applies normal precedence: powers first, then multiplication, then addition, so it evaluates log(1000) as 3 and 2^3 as 8, giving 0.5 + 24 = 24.5. In RAD mode the sin(30) part would mean 30 radians instead, so the mode matters.",
      },
      {
        question: "What does the calculator do with an invalid expression?",
        answer: "It shows a plain-language error instead of a wrong number: division by zero, square root of a negative number, log of zero or a negative number, and asin or acos outside -1 to 1 all explain themselves. Fix the flagged part and calculate again.",
      },
      {
        question: "Does it support cube roots and factorials?",
        answer: "Yes. cbrt(27) is 3, and the ! postfix operator gives factorials: 5! is 120. Positive non-integers use the gamma-function generalization, and negative values show an error.",
      },
    ],
    related: ["percentage-calculator", "bmi-calculator", "age-calculator", "timestamp-converter"],
  },
  // ══════════════════════ TIMEZONE CONVERTER ══════════════════════
  {
    slug: "timezone-converter",
    name: "Timezone Converter",
    description:
      "Convert a date and time between any time zones, build a custom list of target zones, and check a live world clock of major cities.",
    category: "Calculators",
    hub: "/calculators",
    title: "Timezone Converter - World Clock & Meeting Time Planner | BeYourTools",
    metaDescription:
      "Free timezone converter: convert any date and time across all time zones with automatic DST handling, plus a live world clock of 12 major cities. No sign-up.",
    tagline:
      "Scheduling across borders? Pick a date, a source zone and your target zones, and get every conversion with daylight saving handled automatically. It is the tool for the question behind every global meeting: when we say 3pm, what time is that for everyone on the call?",
    keywords: [
      "timezone converter",
      "time zone converter",
      "world clock",
      "convert time zones",
      "meeting time converter",
      "gmt converter",
      "utc converter",
      "time difference calculator",
      "meeting planner time zones",
      "convert time zones for meetings",
      "utc to local converter",
    ],
    howTo: [
      { title: "Enter your date and time", text: "Use the date-time picker, or leave it on now. Then choose which time zone that moment belongs to." },
      { title: "Add target zones", text: "Add any zones you care about from the list: offices, family, clients. Remove them just as easily." },
      { title: "Read the results", text: "Each zone shows the converted local time with its UTC offset, daylight saving already accounted for." },
      { title: "Plan the meeting, not just the conversion", text: "Add one zone per participant and read down the list: the rows that land inside working hours are your meeting window. If a conversion crosses midnight, that zone's local date is the one shown, so nobody joins a day early." },
      { title: "Glance at the world clock", text: "The bottom panel shows the current time in 12 major cities, ticking live." },
    ],
    features: [
      "Convert between any IANA time zones",
      "Automatic daylight saving adjustments via Intl",
      "Half-hour and quarter-hour offsets handled automatically",
      "Add and remove unlimited target zones",
      "Live world clock for 12 major cities",
      "UTC offset shown for every conversion",
      "Works fully offline in your browser",
    ],
    faqs: [
      {
        question: "How does it handle daylight saving time?",
        answer: "Through the browser's built-in Intl timezone database, which tracks historical and upcoming DST rules for every zone. You never need to know when a region switches; the converted times are already correct.",
      },
      {
        question: "Why did a converted time shift by an hour compared to last month?",
        answer: "One of the zones entered or left daylight saving. The converter reflects the rules in effect on the specific date you entered, which is exactly why it beats a fixed offset chart.",
      },
      {
        question: "Which time zones are supported?",
        answer: "All IANA time zones your browser knows, which is several hundred, covering every inhabited region. If a zone is missing, your browser's timezone data is outdated; updating the browser fixes it.",
      },
      {
        question: "Does the world clock update in real time?",
        answer: "Yes, every second. It is the same Intl data as the converter, so what you see matches the conversions exactly.",
      },
      {
        question: "Is an internet connection required?",
        answer: "No. Everything uses data already in your browser. Once the page is loaded, you can convert times with the network off.",
      },
      {
        question: "What is the best time for a meeting between the US and Europe?",
        answer: "Late morning in the US and afternoon in Europe: 9 to 11 AM Eastern is 2 to 4 PM in Central Europe, which suits both sides. For the US and India, 8 to 10 AM Eastern is 6:30 to 8:30 PM India time, so it lands at the end of the Indian workday.",
      },
      {
        question: "Why did my recurring meeting shift by an hour?",
        answer: "Because regions change clocks on different dates. North America switches in mid-March and early November, Europe at the end of March and end of October, and much of Asia never switches at all. During those gap weeks the gap between New York and London is four hours instead of the usual five, so a standing meeting silently moves for half the participants. Converting the specific date, not a fixed offset, is what catches it.",
      },
      {
        question: "What about half-hour time zones like India?",
        answer: "They are handled automatically. India is UTC+5:30, Nepal is UTC+5:45, and parts of Australia sit at UTC+9:30. Because the converter works through the IANA timezone database rather than fixed numbers, those offsets come out right without you doing any extra arithmetic.",
      },
      {
        question: "What does the world clock cover?",
        answer: "Twelve major cities, ticking live every second: Los Angeles, New York, Sao Paulo, London, Paris, Dubai, Karachi, Mumbai, Singapore, Tokyo, Sydney, and Auckland. It uses the same timezone data as the converter, so what you see matches the conversions exactly.",
      },
    ],
    related: ["timestamp-converter", "age-calculator", "bmi-calculator", "percentage-calculator"],
  },
  // ══════════════════════ META TAG GENERATOR ══════════════════════
  {
    slug: "meta-tag-generator",
    name: "Meta Tag Generator",
    description:
      "Generate SEO meta tags, Open Graph and Twitter Card markup from a simple form, with a live Google SERP preview and character counters.",
    category: "Developer Tools",
    hub: "/developer-tools",
    title: "Meta Tag Generator - SEO, Open Graph & Twitter Cards | BeYourTools",
    metaDescription:
      "Free meta tag generator: SEO title and description, Open Graph and Twitter Card tags, canonical and robots, with live Google SERP preview and counters.",
    tagline:
      "Fill in a form, get clean meta tags. Watch a live Google-style preview as you type, with character counters that warn you before you get truncated: aim for roughly 60 characters on the title and 160 on the description, and a 1200x630 image for social cards.",
    keywords: [
      "meta tag generator",
      "seo meta tags",
      "open graph generator",
      "twitter card generator",
      "meta description generator",
      "og tags generator",
      "serp preview",
      "html meta tags",
      "meta description generator tool",
      "twitter card preview",
      "serp preview tool",
    ],
    howTo: [
      { title: "Fill in the form", text: "Enter your title, description, keywords, author, robots rules, canonical URL and social fields." },
      { title: "Watch the preview", text: "The Google-style result updates as you type. Title turns red past ~60 characters, description past ~160." },
      { title: "Set social cards", text: "Choose a Twitter card type and add your Open Graph image URL for rich link previews." },
      { title: "Copy the HTML", text: "One click copies all generated tags, ready to paste into your page's head section." },
      { title: "Check before you publish", text: "Read the preview the way a searcher or a sharer would: does the title make sense alone, does the description sell the click, and does the social image match the page? After publishing, run the live URL through each platform's own debugger once, so the first real share already shows the right card." },
    ],
    features: [
      "SEO title, description, keywords, author and robots tags",
      "Open Graph tags for Facebook and LinkedIn previews",
      "Twitter Card tags with card-type selector",
      "Canonical URL and robots controls",
      "Live Google SERP preview with truncation warnings",
      "Character counters: ~60 for title, ~160 for description",
      "Proper HTML escaping of every value",
      "One-click copy of the generated markup",
    ],
    faqs: [
      {
        question: "Which meta tags actually matter for SEO?",
        answer: "The title tag and meta description. The title is a ranking factor and the headline of your search result; the description does not directly rank you but controls the snippet people read before clicking, which affects click-through rate.",
      },
      {
        question: "Are meta keywords still useful?",
        answer: "No major search engine uses them for ranking, and Google ignores them entirely. The generator includes them only because some internal site-search tools still read them.",
      },
      {
        question: "What does the Open Graph image do?",
        answer: "It is the image shown when your page is shared on Facebook, LinkedIn, Slack, Discord and most messaging apps. Without og:image, platforms pick an image at random, or none. Use a 1200x630 image for best results.",
      },
      {
        question: "Which Twitter card type should I choose?",
        answer: "summary_large_image for articles and landing pages with a strong visual; summary for compact cards like a profile or utility page. The large card gets noticeably more engagement on link shares.",
      },
      {
        question: "What should the canonical URL be?",
        answer: "The single preferred URL of the page, absolute and including https. It tells search engines which version to index when similar content exists at multiple addresses, preventing duplicate-content issues.",
      },
      {
        question: "Why does my link preview show the wrong image?",
        answer: "Usually one of three things: the page has no og:image tag, the image is not 1200x630, or the platform cached an older preview. Fix the tag first, then re-scrape the URL in that platform's debugger to clear the cache. On X, a missing twitter:card tag can also fall back to a small summary card, and X does not support SVG images.",
      },
      {
        question: "Should the Open Graph title differ from the page title?",
        answer: "It can. The page title is written for search results, while og:title is written for social feeds, where a slightly more conversational version often reads better. Keep both truthful and about the same page; if you only fill in one, most platforms reuse it for the other.",
      },
      {
        question: "How long should a meta description be?",
        answer: "Roughly 120 to 160 characters. Google truncates longer descriptions, so the key point and the reason to click should sit early. The description does not directly rank the page, but it controls the snippet people read before clicking, which affects click-through rate.",
      },
      {
        question: "What is the difference between summary and summary_large_image?",
        answer: "summary is a compact card with a small thumbnail, suited to profiles and utility pages. summary_large_image shows a wide 1200x630 image above the text and gets noticeably more engagement on link shares, so use it for articles and landing pages with a strong visual.",
      },
    ],
    related: ["url-encoder-decoder", "hash-generator", "regex-tester", "password-generator"],
  },
];
export function getGeneralTool(slug: string): GeneralTool | undefined {
  return generalTools.find((t) => t.slug === slug);
}

export function generalToolsByCategory(category: GeneralToolCategory): GeneralTool[] {
  return generalTools.filter((t) => t.category === category);
}

export function relatedGeneralTools(slug: string, max = 4): GeneralTool[] {
  const tool = getGeneralTool(slug);
  if (!tool) return [];
  return tool.related
    .map((s) => getGeneralTool(s))
    .filter((t): t is GeneralTool => Boolean(t))
    .slice(0, max);
}
