import styles from "./home.module.css";

export default function Integration() {
  return (
    <section id="integration">
      <h2>AI-Assisted Integration Development</h2>
      <div className={styles.prose}>
        <p>
          I design and run a workflow that connects business rules directly to automated
          development. Vendor specifications, stakeholder decisions, and production query
          results become requirements, field mappings, and test criteria, each traced to its
          source. Claude Code then builds the integration from that traced context.
        </p>
        <p>
          The builds start from the real system: its production data model, how its fields are
          populated, and the rules its business owners have confirmed. Field meanings are
          checked against actual value distributions, because labels are often wrong or
          undocumented. Each integration is therefore built around the system it supports.
        </p>
        <p>
          The first use was a weekly retirement plan funding and census file covering about 50
          mapped fields. The test file was built independently of the platform vendor&apos;s
          build schedule and passed the recordkeeper&apos;s structure review.
        </p>
        <p>
          I also wrote the controls around the workflow: source traceability, labeled
          inferences, separate analyst and QA validation, and human ownership of every business
          decision.
        </p>
      </div>
    </section>
  );
}
