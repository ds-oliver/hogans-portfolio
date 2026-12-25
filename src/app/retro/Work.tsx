import styles from "./retro.module.css";

// Client work product stays unpublished: no client name, data, code, mappings,
// screenshots or measured figures. Dollar amounts are hypothetical and say so.
const SUPPORTS = [
  [
    "Estimating and forecasting",
    "Engineers price new work from actual awarded prices and the range contractors bid. The same history is a base for cost forecasting and predictive models.",
  ],
  [
    "Award review",
    "The agency can see how often awards differ from the low bid, trace the reasons, and fix the ones that are process problems with clearer bid forms, pre-bid checklists, or earlier review.",
  ],
  [
    "Leadership reporting",
    "One consistent dataset gives executives a way to track how the bid process performs across projects and over time.",
  ],
  [
    "Early warning",
    "Unit prices far outside the competitive range stand out before they become change order costs.",
  ],
  [
    "Less manual work",
    "Automated loading replaces hand transcription and reduces reliance on one person to compile and check the results.",
  ],
];

const TECHNICAL = [
  ["Source", "Bid tabulations, or bid tabs: spreadsheets listing the price each contractor submitted for every item on a project."],
  ["Platform", "Databricks, in layers from raw files through reporting tables. Power BI for search, comparison, and export."],
  ["Matching", "Items, units, and contractor names are matched to standard values through reference files."],
  ["Checks", "Each run lists anything it could not match. The load stops if a reference file edit is invalid."],
  ["Upkeep", "Agency staff add bid tabs and update mappings without code."],
];

const OTHER_AREAS = [
  [
    "Utilities and energy",
    "Validated meter readings and billing records in one model can show where usage and billing disagree, and give planners a history to forecast demand from.",
  ],
  [
    "Insurance and payroll",
    "Matching two systems of record by rule can surface differences before they reach a payment, and show managers where in the process errors start.",
  ],
  [
    "Public sector reporting",
    "Shared definitions let departments and leadership read the same number, compare periods, and see which processes are slowing down.",
  ],
];

export function Rows({ items }: { items: string[][] }) {
  return (
    <dl className={styles.rows}>
      {items.map(([name, text]) => (
        <div key={name}>
          <dt>{name}</dt>
          <dd>{text}</dd>
        </div>
      ))}
    </dl>
  );
}

export function Facts({ items }: { items: string[][] }) {
  return (
    <dl className={styles.facts}>
      {items.map(([label, value]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

export default function Work() {
  return (
    <>
      <section id="work">
        <h2>Work</h2>
        <div className={styles.work}>
          <h3>Construction bid analytics for a public port authority</h3>
          <p>
            The agency had years of construction bid results in project-by-project
            spreadsheets, each laid out differently. I built an automated pipeline that reads
            each one, standardizes the items, units, and contractor names against the
            agency&apos;s spec catalog, and loads one clean dataset. Engineers use a Power BI
            report to search past awarded prices, compare contractors, and see where an award
            differed from the lowest bid.
          </p>
        </div>

        <h3 className={styles.sub}>What it supports</h3>
        <Rows items={SUPPORTS} />

        <div className={styles.example}>
          <h3>Potential cost impact: a hypothetical example</h3>
          <p>
            Take a $15M project with a 5% gap between the lowest and second-lowest bids.
            Losing a qualified low bid to a fixable issue, such as a form error or a missing
            document, would mean paying about $750K more for the same work. A few of those
            across a multi-year capital program would add up to millions.
          </p>
          <p className={styles.note}>
            These figures are illustrative. They are not results from the agency.
          </p>
        </div>

        <div className={styles.work}>
          <details>
            <summary>Technical details</summary>
            <Facts items={TECHNICAL} />
          </details>
          <p>I can go through the approach in more depth in a meeting.</p>
        </div>
      </section>

      <section id="areas">
        <h2>Other areas</h2>
        <p className={styles.lead}>
          The same method, clean records first and then analysis on top of them, applies to
          other kinds of data I work with.
        </p>
        <Rows items={OTHER_AREAS} />
      </section>
    </>
  );
}
