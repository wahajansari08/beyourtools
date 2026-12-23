import { localizeMetadata } from "@/lib/i18n-content";
import type { Metadata } from "next";
import FinanceToolPage from "@/components/finance/FinanceToolPage";
import PaycheckClient from "./PaycheckClient";
import { createToolMetadata } from "@/lib/seo";

const __enMetadata: Metadata = createToolMetadata({
  title: "Paycheck Calculator 2027 - Take-Home Pay After Tax | BeYourTools",
  description: "Estimate 2027 take-home pay after federal and state taxes, Social Security, and Medicare. Uses the 2027 single-filer brackets, $16,600 standard deduction, and $192,300 Social Security wage base.",
  keywords: "paycheck calculator, paycheck calculator 2027, take home pay calculator, net pay calculator, after tax pay, FICA calculator, salary after tax, paycheck breakdown",
  path: "/paycheck-calculator",
});

export default function PaycheckPage() {
  return (
    <FinanceToolPage
      slug="paycheck-calculator"
      title="Paycheck Calculator"
      cluster="Salary & Income"
      tagline="Estimate your take-home pay after federal and state taxes, FICA (Social Security + Medicare), 401(k) contributions, and other deductions, line by line."
      description="Free US paycheck calculator for 2027. Enter annual salary, pay period, state tax rate, and deductions to estimate net take-home pay per paycheck. Federal tax uses the 2027 single-filer brackets after the $16,600 standard deduction, Social Security uses the 2027 wage base of $192,300, and state tax uses the flat rate you enter. Results show gross pay, each tax line, and net pay per paycheck."
      formulaExplanation={
        <>
          <p><strong style={{ color: "var(--text-secondary)" }}>Gross Paycheck</strong> = Annual Salary ÷ Pay Periods per Year</p>
          <p><strong style={{ color: "var(--text-secondary)" }}>Federal Income Tax</strong> = 2027 single-filer brackets (10% to 37%) applied to annual wages after pre-tax deductions, minus the $16,600 standard deduction. For a standard Form W-4 this matches the IRS Publication 15-T percentage method.</p>
          <p><strong style={{ color: "var(--text-secondary)" }}>Social Security</strong> = 6.2% of wages up to the 2027 wage base of $192,300, so the most an employee pays in 2027 is $11,922.60</p>
          <p><strong style={{ color: "var(--text-secondary)" }}>Medicare</strong> = 1.45% of all wages, plus an extra 0.9% on wages over $200,000. There is no wage cap for Medicare.</p>
          <p><strong style={{ color: "var(--text-secondary)" }}>Net Pay</strong> = Gross − Federal Tax − State Tax − FICA − Pre-tax Deductions − Other</p>
          <p className="text-xs mt-2" style={{ color: "var(--text-subtle)" }}>
            Traditional 401(k) contributions reduce income tax but not Social Security or Medicare. Health premiums paid through a cafeteria plan reduce all three. The state line is your entered flat rate applied to pay after pre-tax deductions, with no state brackets or state standard deduction. Social Security and extra Medicare figures are yearly totals spread evenly over paychecks, so a real late-year paycheck can differ once a cap or threshold is passed. Results are estimates, actual withholding depends on your W-4 and filing status.
          </p>
        </>
      }
      faqs={[
        { question: "What is FICA?", answer: "FICA (Federal Insurance Contributions Act) covers Social Security (6.2% up to the 2027 wage base of $192,300) and Medicare (1.45% on all wages, plus an extra 0.9% withheld on wages over $200,000). Your employer matches the 6.2% and 1.45%, but not the extra 0.9%. Below the wage base, the employee share is 7.65% of wages." },
        { question: "How does a 401(k) contribution reduce taxes?", answer: "Traditional 401(k) contributions are made pre-tax, reducing your federally taxable income. A 6% contribution on a $70,000 salary reduces taxable wages by $4,200. Under the 2027 single-filer brackets that saves $641.50 of federal tax for the year, because part of the $4,200 would have been taxed at 22% and part at 12%." },
        { question: "Why are state taxes not calculated automatically?", answer: "State tax rates, brackets, and rules vary enormously, from 0% in states like Texas and Florida to over 13% in California. Enter your effective or marginal state rate for a reasonable estimate." },
        { question: "What is the difference between bi-weekly and semi-monthly pay?", answer: "Bi-weekly = paid every two weeks, 26 paychecks per year. Semi-monthly = paid twice a month on fixed dates (e.g. 1st and 15th), 24 paychecks per year. Annual gross is the same; per-paycheck amounts differ." },
        { question: "Why is this an estimate?", answer: "Actual withholding depends on your W-4 allowances, filing status, additional income, itemised deductions, and credits. This calculator uses the 2027 single-filer brackets, the $16,600 standard deduction, and the $192,300 Social Security wage base as a planning approximation. It does not model married or head-of-household brackets, credits, or state brackets." },
        { question: "How do I increase my take-home pay?", answer: "Increase pre-tax deductions (higher 401k contribution, HSA, FSA), adjust W-4 withholding if you consistently get large refunds, or reduce state tax liability through deductions available in your state." },
        { question: "How much of my paycheck goes to FICA?", answer: "The employee share is 7.65% of gross wages: 6.2% Social Security plus 1.45% Medicare. On a $60,000 salary that is $3,720 Social Security and $870 Medicare, $4,590 in total, before any income tax." },
        { question: "Why is my take-home pay only 70 to 85% of my gross pay?", answer: "Federal income tax, state tax, and FICA are withheld before the money reaches you, and pre-tax deductions like health premiums come out too. The exact share depends on income, state, and filing status, which is why two people on the same salary can take home different amounts." },
        { question: "Does a 401(k) contribution reduce Social Security and Medicare tax?", answer: "No. Traditional 401(k) contributions lower federal and state income tax, but Social Security and Medicare are still charged on your full gross wages. Health, HSA, and FSA premiums are different: they lower both income tax and FICA." },
        { question: "What changed for 2027 paychecks?", answer: "The seven federal rates stayed at 10% to 37%, but every bracket threshold rose by about 3% and the single standard deduction rose from $16,100 to $16,600, so most workers have slightly less federal tax withheld from the first paycheck paid in 2027. The Social Security wage base rose from $184,500 to $192,300, which only affects pay above $184,500. On a $60,000 salary with no other deductions, federal tax falls by $68 a year, about $2.62 per biweekly paycheck." },
        { question: "When does Social Security tax stop during the year?", answer: "Once your wages for the year reach $192,300 in 2027, Social Security withholding stops for the rest of the year and each paycheck gets bigger by the 6.2% that was coming out. It starts again with the first paycheck of the next year. This calculator spreads the yearly Social Security total evenly over paychecks, so it shows the average rather than the stop-and-start pattern." },
      ]}
    >
      <PaycheckClient />
    </FinanceToolPage>
  );
}


export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return localizeMetadata(locale, "paycheck-calculator", __enMetadata);
}
