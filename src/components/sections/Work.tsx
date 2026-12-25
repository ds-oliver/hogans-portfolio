// No client name, client data or measured figures without written approval.
// Dollar amounts are hypothetical and labeled as such.
const supports = [
  {
    title: "Estimating and forecasting",
    description:
      "Engineers price new work from actual awarded prices and the range contractors bid. The same history is a base for cost forecasting and predictive models.",
  },
  {
    title: "Award review",
    description:
      "The agency can see how often awards differ from the low bid, trace the reasons, and fix the ones that are process problems with clearer bid forms, pre-bid checklists, or earlier review.",
  },
  {
    title: "Leadership reporting",
    description:
      "One consistent dataset gives executives a way to track how the bid process performs across projects and over time.",
  },
  {
    title: "Early warning",
    description:
      "Unit prices far outside the competitive range stand out before they become change order costs.",
  },
];

export default function Work() {
  return (
    <section id="work" className="py-24 px-6">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-center text-3xl sm:text-4xl font-semibold text-ink mb-10">
          Work
        </h2>
        <div className="rounded-lg border border-surface-line bg-surface-raised p-8">
          <p className="text-xs uppercase tracking-wider text-layer-2 mb-2">
            Public port authority
          </p>
          <h3 className="text-xl font-semibold text-ink mb-6">
            Construction bid analytics
          </h3>
          <div className="space-y-5 text-ink-muted leading-relaxed">
            <p>
              The agency had years of construction bid results in project-by-project
              spreadsheets, each laid out differently. I built an automated pipeline
              that reads each one, standardizes the items, units, and contractor names
              against the agency&apos;s spec catalog, and loads one clean dataset.
            </p>
            <p>
              Engineers use a Power BI report to search past awarded prices, compare
              contractors, and see where an award differed from the lowest bid. Agency
              staff add new bids and update mappings without code.
            </p>
          </div>

          <dl className="mt-8 space-y-5">
            {supports.map((item) => (
              <div key={item.title}>
                <dt className="font-semibold text-ink">{item.title}</dt>
                <dd className="mt-1 text-ink-muted leading-relaxed">{item.description}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-8 border-t border-surface-line pt-6">
            <h4 className="font-semibold text-ink">
              Potential cost impact: a hypothetical example
            </h4>
            <p className="mt-2 text-ink-muted leading-relaxed">
              Take a $15M project with a 5% gap between the lowest and second-lowest
              bids. Losing a qualified low bid to a fixable issue, such as a form error
              or a missing document, would mean paying about $750K more for the same
              work. A few of those across a multi-year capital program would add up to
              millions.
            </p>
            <p className="mt-2 text-sm text-ink-muted">
              These figures are illustrative. They are not results from the agency.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
