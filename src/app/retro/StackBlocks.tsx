"use client";

import { useState } from "react";
import styles from "./retro.module.css";

// Same tools and tiers as the Technology Stack section on the main site.
const DOMAINS = [
  {
    name: "Platforms",
    production: ["Databricks", "SQL Server and T-SQL", "Oracle", "Power BI"],
    working: ["Synapse", "Snowflake", "Postgres"],
  },
  {
    name: "Pipelines",
    production: ["Python", "SQL"],
    working: ["Boomi", "Azure DevOps", "Airflow", "Incremental and full-load patterns"],
  },
  {
    name: "Formats and mapping",
    production: [
      "X12 EDI 834",
      "X12 EDI 820",
      "Fixed-length flat files",
      "Proprietary flat files",
      "Source-to-target mapping",
      "Data contracts",
      "Dimensional modeling",
      "Slowly changing dimensions",
    ],
    working: [],
  },
  {
    name: "Validation",
    production: ["Reconciliation queries", "Row and aggregate checks", "Exception reporting"],
    working: [],
  },
];

export default function StackBlocks() {
  const [active, setActive] = useState<string | null>(null);

  return (
    <div className={styles.stack}>
      {DOMAINS.map((domain) => {
        const tools = [
          ...domain.production.map((label) => ({ label, solid: true })),
          ...domain.working.map((label) => ({ label, solid: false })),
        ];
        return (
          <div key={domain.name}>
            <h3>{domain.name}</h3>
            <div className={styles.toolBlocks} aria-hidden="true">
              {tools.map((t) => (
                <span
                  key={t.label}
                  className={t.solid ? styles.solid : styles.outline}
                  data-active={active === t.label}
                  onPointerEnter={() => setActive(t.label)}
                  onPointerLeave={() => setActive(null)}
                />
              ))}
            </div>
            <ul className={styles.tools}>
              {tools.map((t) => (
                <li
                  key={t.label}
                  data-active={active === t.label}
                  data-solid={t.solid}
                  onPointerEnter={() => setActive(t.label)}
                  onPointerLeave={() => setActive(null)}
                >
                  {t.label}
                  {!t.solid && <span className="sr-only"> (working knowledge)</span>}
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </div>
  );
}
