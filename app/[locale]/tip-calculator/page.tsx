import { localizeMetadata } from "@/lib/i18n-content";
import type { Metadata } from "next";
import FinanceToolPage from "@/components/finance/FinanceToolPage";
import TipClient from "./TipClient";
import { createToolMetadata } from "@/lib/seo";

const __enMetadata: Metadata = createToolMetadata({
  title: "Tip Calculator - Split the Bill Fairly | BeYourTools",
  description: "Calculate the tip on any bill and split the total between any number of people. Preset percentages, tip on pre-tax amount, and round-up options.",
  keywords: "tip calculator, gratuity calculator, split bill calculator, bill splitter, restaurant tip calculator, how much to tip",
  path: "/tip-calculator",
});

export default function TipPage() {
  return (
    <FinanceToolPage
      slug="tip-calculator"
      title="Tip Calculator"
      cluster="Tax & Pricing"
      tagline="Bill on the table, friends looking at you? Pick a tip percentage, set how many people are splitting, and get the exact per-person amount in seconds."
      description="Free tip calculator and bill splitter. Enter the bill, choose a tip percentage, and split the total fairly between any number of people, with pre-tax tipping and round-up options."
      formulaExplanation={
        <>
          <p>The math is two steps:</p>
          <p><strong style={{ color: "var(--text-secondary)" }}>Tip = Bill × Tip %</strong> and <strong style={{ color: "var(--text-secondary)" }}>Per person = (Bill + Tip) ÷ People</strong></p>
          <p>If you tip on the pre-tax amount, the tax is subtracted from the bill before the percentage is applied, then added back to the total. Rounding up makes each person&apos;s share a whole dollar amount, which slightly raises the effective tip.</p>
          <p className="text-xs mt-2" style={{ color: "var(--text-subtle)" }}>
            <strong>Example:</strong> $86.40 bill · 18% tip · split 4 ways<br />
            Tip = <strong>$15.55</strong>, total $101.95, each person pays <strong>$25.49</strong>
          </p>
        </>
      }
      faqs={[
        { question: "How much should I tip at a restaurant?", answer: "In the United States, 15 to 20 percent of the pre-tax bill is standard for table service: 15 percent for adequate service, 18 to 20 percent for good service, and 25 percent or more for exceptional service. Counter service and takeout are usually 0 to 10 percent. Tipping customs vary a lot by country; in much of Europe a service charge is included and rounding up is enough." },
        { question: "Should I tip on the pre-tax or post-tax amount?", answer: "Etiquette guides generally say tip on the pre-tax subtotal, since tax is not part of the service. In practice many people tip on the total for simplicity; the difference is small (on an $86 bill with 8 percent tax, tipping 18 percent post-tax adds about $1.24). This calculator lets you switch between the two." },
        { question: "How do I split a bill evenly with tip?", answer: "Add the tip to the bill, then divide by the number of people. For example, an $86.40 bill with an 18 percent tip is $101.95 total, which split four ways is $25.49 each. Turn on round-up if you want each person to pay a clean whole-dollar amount." },
        { question: "What if the bill already includes a service charge?", answer: "Check the receipt for lines like 'service charge', 'gratuity included' or 'auto-gratuity', common for large parties. If a service charge is already added, an extra tip is optional and usually only for service that went beyond expectations. Do not tip twice by accident." },
        { question: "How much do I tip for delivery, taxis and haircuts?", answer: "Common US guidelines: food delivery 15 to 20 percent (at least $3 to $5 on small orders), taxi and rideshare 15 to 20 percent, haircuts and salon services 15 to 20 percent, bartenders $1 to $2 per drink or 15 to 20 percent of the tab. These are customs, not rules; adjust for service quality and local norms." },
        { question: "Is my bill information uploaded anywhere?", answer: "No. The calculation runs entirely in your browser. Nothing you type is sent to a server." },
      ]}
    >
      <TipClient />
    </FinanceToolPage>
  );
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return localizeMetadata(locale, "tip-calculator", __enMetadata);
}
