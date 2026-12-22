import { localizeMetadata } from "@/lib/i18n-content";
import type { Metadata } from "next";
import FinanceToolPage from "@/components/finance/FinanceToolPage";
import MortgageClient from "./MortgageClient";
import { createToolMetadata } from "@/lib/seo";

const __enMetadata: Metadata = createToolMetadata({
  title: "Mortgage Calculator - Monthly Payment with Tax & Insurance | BeYourTools",
  description: "Estimate your monthly mortgage payment including principal, interest, property tax, home insurance, PMI and HOA dues, with a year-by-year amortization breakdown.",
  keywords: "mortgage calculator, monthly mortgage payment, home loan calculator, mortgage payment calculator, house payment calculator, piti calculator",
  path: "/mortgage-calculator",
});

export default function MortgagePage() {
  return (
    <FinanceToolPage
      slug="mortgage-calculator"
      title="Mortgage Calculator"
      cluster="Loans"
      tagline="See the real monthly cost of a home loan, not just principal and interest: add property tax, insurance, PMI and HOA dues, then watch the balance fall year by year."
      description="Free mortgage calculator. Enter home price, down payment, interest rate and term to estimate your monthly payment with taxes, insurance, PMI and HOA, plus total interest and a year-by-year amortization breakdown."
      formulaExplanation={
        <>
          <p>The monthly principal-and-interest payment on a fixed-rate mortgage is:</p>
          <p><strong style={{ color: "var(--text-secondary)" }}>M = P × r(1 + r)^n ÷ ((1 + r)^n − 1)</strong></p>
          <p>Where P is the loan amount (home price minus down payment), r is the monthly interest rate (annual rate ÷ 12), and n is the number of monthly payments (term in years × 12). Property tax, insurance, PMI and HOA dues are added on top to give the full monthly housing payment.</p>
          <p className="text-xs mt-2" style={{ color: "var(--text-subtle)" }}>
            <strong>Example:</strong> $400,000 home · 20% down ($80,000) · 6.5% rate · 30 years<br />
            Loan $320,000, principal &amp; interest ≈ <strong>$2,022.62/month</strong>, total interest over 30 years ≈ $408,142
          </p>
        </>
      }
      faqs={[
        { question: "How is a monthly mortgage payment calculated?", answer: "The lender spreads the loan amount plus interest over the term in equal monthly payments. Each payment first covers that month's interest on the remaining balance, and the rest reduces the principal. Early payments are mostly interest; later payments are mostly principal. Property tax, home insurance, PMI and HOA dues are usually collected on top, which is why the full monthly payment is higher than principal and interest alone." },
        { question: "What is PITI?", answer: "PITI stands for Principal, Interest, Taxes and Insurance, the four parts of a typical monthly mortgage payment. Lenders often collect the tax and insurance portions monthly into an escrow account and pay those bills for you once or twice a year. This calculator shows each part separately so you can see what is driving the total." },
        { question: "How much down payment do I need?", answer: "Twenty percent down avoids private mortgage insurance (PMI) on most conventional loans and lowers the payment, but many buyers put down less: 3 to 5 percent is common for first-time buyers, and some loan programs allow zero down. A smaller down payment means a larger loan, a higher monthly payment, and usually PMI until you reach 20 percent equity." },
        { question: "What is PMI and when does it end?", answer: "Private mortgage insurance protects the lender if you default, and you pay for it when your down payment is under 20 percent on a conventional loan. It typically costs 0.3 to 1.5 percent of the loan amount per year. You can usually request removal once your balance falls to 80 percent of the home's value, and it must end automatically at 78 percent on most loans." },
        { question: "Is a 15-year or 30-year mortgage better?", answer: "A 15-year mortgage has a much higher monthly payment but far less total interest, and usually a lower rate. On a $320,000 loan at 6.5 percent, 30 years costs about $408,000 in interest; at 5.75 percent over 15 years the interest is about $158,000, but the payment jumps from roughly $2,023 to $2,657. Choose 15 years if the payment fits your budget comfortably; choose 30 if you need the lower required payment and invest or prepay the difference." },
        { question: "How do extra payments affect my mortgage?", answer: "Extra money paid toward principal reduces the balance that interest is charged on, so the loan ends sooner and total interest falls. Even $200 extra per month on a $320,000 loan at 6.5 percent over 30 years pays the loan off about 6.5 years early and saves roughly $105,000 in interest. Enter an extra monthly amount in this calculator to see your own figures. Check your loan has no prepayment penalty first." },
        { question: "Does this calculator include closing costs?", answer: "No. Closing costs (lender fees, appraisal, title insurance, prepaid taxes and insurance) are one-time costs at purchase, typically 2 to 5 percent of the home price, and are separate from the monthly payment. Budget for them alongside your down payment." },
        { question: "Are my numbers uploaded anywhere?", answer: "No. The calculation runs entirely in your browser. Your home price, income-related figures and loan details never leave your device." },
      ]}
    >
      <MortgageClient />
    </FinanceToolPage>
  );
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return localizeMetadata(locale, "mortgage-calculator", __enMetadata);
}
