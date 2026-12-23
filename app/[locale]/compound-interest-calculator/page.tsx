import { localizeMetadata } from "@/lib/i18n-content";
import type { Metadata } from "next";
import { Link } from "@/i18n/navigation";
import FinanceToolPage from "@/components/finance/FinanceToolPage";
import CompoundInterestClient from "./CompoundInterestClient";
import { createToolMetadata } from "@/lib/seo";

const __enMetadata: Metadata = createToolMetadata({
  title: "Compound Interest Calculator - Future Value with Monthly Contributions | BeYourTools",
  description: "Calculate compound interest on a principal plus monthly contributions. See future value, interest earned, effective annual rate and yearly growth.",
  keywords: "compound interest calculator, compound interest formula, future value calculator, investment growth calculator, monthly contribution calculator, effective annual rate",
  path: "/compound-interest-calculator",
});

export default function CompoundInterestPage() {
  return (
    <FinanceToolPage
      slug="compound-interest-calculator"
      title="Compound Interest Calculator"
      cluster="Savings & Interest"
      tagline="See how a starting principal plus regular monthly contributions grows when interest earns interest. Pick a compounding frequency and contribution timing, then read the future value, the interest earned, and the year-by-year breakdown."
      description="Free compound interest calculator. Enter a principal, monthly contribution, annual rate, compounding frequency and years to see the future value, total contributions, interest earned, effective annual rate and a year-by-year growth table."
      formulaExplanation={
        <>
          <p>
            <strong style={{ color: "var(--text-secondary)" }}>The short answer:</strong>{" "}
            compound interest grows money faster than simple interest because each
            period earns interest on the principal plus all interest already earned.
            For example, $10,000 plus $200 a month at 7% a year, compounded monthly
            for 20 years, grows to <strong style={{ color: "var(--text-secondary)" }}>$144,572.72</strong>.
            You put in $58,000 of that ($10,000 up front and $48,000 in monthly
            contributions) and interest earns the other $86,572.72, about 60% of
            the final balance. The calculator above is prefilled with this example
            so you can check the figures, then change any input to model your own.
          </p>
          <p>The growth of the starting principal follows the standard compound interest formula:</p>
          <p><strong style={{ color: "var(--text-secondary)" }}>A = P × (1 + r ÷ n)^(n × t)</strong></p>
          <p>
            Where P is the starting principal, r is the annual interest rate as a
            decimal, n is the number of compounding periods per year (365 for
            daily, 12 for monthly, 4 for quarterly, 1 for annually), and t is the
            number of years. Monthly contributions are added on top: each $200
            deposit then compounds for the months that remain, which is the future
            value of a monthly annuity. In this calculator, contributions grow at
            the equivalent monthly rate derived from your compounding frequency,
            i = (1 + r ÷ n)^(n ÷ 12) − 1, so all four frequencies are compared on
            the same footing. You also choose whether each contribution lands at
            the beginning or the end of the month. Beginning-of-month deposits
            earn one extra month of interest each, so in the example above they
            finish at $145,180.47 instead of $144,572.72, a difference of $607.75.
          </p>
          <p>
            Compounding frequency matters, but less than the rate or the time
            period. The same $10,000 plus $200 a month at 7% for 20 years, with
            end-of-month contributions, gives:
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b text-left" style={{ borderColor: "var(--border)" }}>
                  <th className="py-2 font-medium" style={{ color: "var(--text-muted)" }}>Compounding</th>
                  <th className="py-2 text-right font-medium" style={{ color: "var(--text-muted)" }}>Effective annual rate</th>
                  <th className="py-2 text-right font-medium" style={{ color: "var(--text-muted)" }}>Future value</th>
                  <th className="py-2 text-right font-medium" style={{ color: "var(--text-muted)" }}>Interest earned</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["Annually", "7.000%", "$140,204.12", "$82,204.12"],
                  ["Quarterly", "7.186%", "$143,739.17", "$85,739.17"],
                  ["Monthly", "7.229%", "$144,572.72", "$86,572.72"],
                  ["Daily", "7.250%", "$144,982.48", "$86,982.48"],
                ].map(([freq, ear, fv, interest]) => (
                  <tr key={freq} className="border-b" style={{ borderColor: "var(--border)" }}>
                    <td className="py-1.5" style={{ color: "var(--text-muted)" }}>{freq}</td>
                    <td className="py-1.5 text-right" style={{ color: "var(--text-primary)" }}>{ear}</td>
                    <td className="py-1.5 text-right font-medium" style={{ color: "var(--text-primary)" }}>{fv}</td>
                    <td className="py-1.5 text-right" style={{ color: "var(--text-primary)" }}>{interest}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            The effective annual rate is what a nominal rate really earns in a
            year once compounding is included: (1 + r ÷ n)^n − 1. A nominal 7%
            compounded monthly is really 7.229% a year. To convert between a
            nominal rate and its effective yield on its own, use the{" "}
            <Link href="/apy-calculator" className="underline" style={{ color: "var(--accent-text)" }}>APY Calculator</Link>.
            To see the non-compounding version of the same numbers, compare the{" "}
            <Link href="/simple-interest-calculator" className="underline" style={{ color: "var(--accent-text)" }}>Simple Interest Calculator</Link>:
            $10,000 at 7% for 20 years earns $14,000 of simple interest, while
            monthly compounding on the principal alone reaches $40,387.39, which
            is $30,387.39 of interest.
          </p>
          <p>
            The year-by-year table shows why time does the heavy lifting. In the
            worked example the balance is $13,201.42 after year 1, $28,494.83
            after year 5, and $54,713.58 after year 10, then it more than doubles
            again in the second decade. Interest earned in the final year alone is
            far larger than in the first, because it is charged on a much bigger
            balance. If you are saving toward a fixed target amount instead, the{" "}
            <Link href="/savings-goal-calculator" className="underline" style={{ color: "var(--accent-text)" }}>Savings Goal Calculator</Link>{" "}
            works backwards from the goal to the monthly deposit, and the{" "}
            <Link href="/savings-calculator" className="underline" style={{ color: "var(--accent-text)" }}>Savings Calculator</Link>{" "}
            models deposits on monthly, quarterly, or annual schedules. For the
            full explanation with more worked numbers, read our{" "}
            <Link href="/blog/what-is-compound-interest" className="underline" style={{ color: "var(--accent-text)" }}>compound interest guide</Link>.
          </p>
          <p>
            <strong style={{ color: "var(--text-secondary)" }}>Honest limits:</strong>{" "}
            this is a projection, not a guarantee. It assumes the rate stays
            constant for the whole period and that every contribution is made on
            schedule. It does not include taxes on interest or gains, account or
            fund fees, or inflation, so the spending power of the final balance
            will be lower than the headline figure. Real investment returns also
            vary from year to year rather than arriving at a smooth fixed rate.
            Use the result to compare scenarios, such as starting earlier versus
            contributing more, not as a promise of what you will have.
          </p>
        </>
      }
      faqs={[
        { question: "What is the compound interest formula?", answer: "A = P x (1 + r/n)^(n x t), where P is the principal, r is the annual rate as a decimal, n is the number of compounding periods per year, and t is the years. At 7% compounded monthly, $10,000 for 20 years is 10000 x (1 + 0.07/12)^240 = $40,387.39. When you add monthly contributions, each deposit compounds for the months left after it is made, which this calculator adds month by month on top of the principal formula." },
        { question: "How much difference does compounding frequency make?", answer: "Less than most people expect. With $10,000 plus $200 a month at 7% for 20 years, annual compounding ends at $140,204.12, monthly at $144,572.72, and daily at $144,982.48. Going from annual to daily adds $4,778.36 over 20 years, while the rate and the time period move the result far more. Frequency is worth checking when comparing accounts, but it should not be the deciding factor." },
        { question: "Does it matter if contributions are made at the beginning or end of the month?", answer: "Yes, by one month of interest on every deposit. In the worked example, beginning-of-month contributions finish at $145,180.47 and end-of-month contributions at $144,572.72, a difference of $607.75 over 20 years. If your deposit leaves your account on payday at the start of the month, use the beginning setting; if it is invested at month end, use the end setting." },
        { question: "How is compound interest different from simple interest?", answer: "Simple interest is paid only on the original principal, so it earns the same amount every year. Compound interest is paid on the principal plus interest already earned, so the yearly amount grows. On $10,000 at 7% over 20 years, simple interest earns $14,000 in total, while monthly compounding earns $30,387.39 on the principal alone, more than double." },
        { question: "What interest rate should I enter?", answer: "Use the rate your account or investment actually pays or is expected to return, and test a lower rate as well to see a cautious scenario. A high-yield savings account might pay around 4 to 5%, while long-run stock market returns have historically averaged higher but with large year-to-year swings and no guarantee. The calculator assumes whatever rate you enter stays constant, so a realistic or slightly conservative rate gives a more useful plan." },
        { question: "Does this calculator include taxes, fees, or inflation?", answer: "No. The projection is before tax and fees, and in nominal dollars, so it does not adjust for inflation. To estimate growth in today's spending power, subtract expected inflation from the rate you enter: at 7% nominal and 3% inflation, entering about 4% gives a rough real-terms picture. Tax depends on the account type and your country, so treat the result as a planning estimate." },
        { question: "How long does it take money to double with compound interest?", answer: "The Rule of 72 gives a quick estimate: divide 72 by the annual rate. At 7%, that is about 10.3 years; the exact figure with monthly compounding is about 9.9 years. At 4%, money takes roughly 18 years to double. This is why starting earlier often beats contributing more later: every extra doubling period multiplies the whole balance, not just the new deposits." },
      ]}
    >
      <CompoundInterestClient />
    </FinanceToolPage>
  );
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return localizeMetadata(locale, "compound-interest-calculator", __enMetadata);
}
