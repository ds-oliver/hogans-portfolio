import styles from "./home.module.css";

const GROUPS = [
  {
    name: "Production and applied experience",
    solid: true,
    domains: [
      { name: "Platforms", tools: ["Databricks", "SQL Server and T-SQL", "Oracle", "Power BI"] },
      {
        name: "Pipelines",
        tools: [
          "Python",
          "SQL",
          "Incremental and full-load patterns",
          "Azure DevOps repos, pipelines, and backlogs",
        ],
      },
      {
        name: "AI-assisted development",
        tools: [
          "Claude Code",
          "Requirements and mappings traced to source",
          "Analyst and QA validation of AI output",
        ],
      },
      {
        name: "Microsoft administration",
        tools: [
          "Dynamics 365",
          "Lifecycle Services (LCS)",
          "D365 version updates and smoke testing",
          "Power Platform admin center",
          "Dataverse usage reporting",
          "Enterprise Agreement negotiation",
        ],
      },
      {
        name: "Formats and mapping",
        tools: [
          "X12 EDI 834",
          "X12 EDI 820",
          "Fixed-length flat files",
          "Proprietary flat files",
          "Source-to-target mapping",
          "Data contracts",
          "Dimensional modeling",
          "Slowly changing dimensions",
        ],
      },
      {
        name: "Validation",
        tools: [
          "Reconciliation queries",
          "Row and aggregate checks",
          "Exception reporting",
          "Cross-system reconciliation",
          "Incident root-cause tracing",
        ],
      },
      {
        name: "Requirements and delivery",
        tools: [
          "Requirements through sign-off",
          "Requirements traceability",
          "Effort estimation",
          "Vendor scope negotiation",
          "Change-advisory packages",
          "Technical runbooks",
        ],
      },
    ],
  },
  {
    name: "Working knowledge",
    solid: false,
    domains: [
      { name: "Platforms", tools: ["Synapse", "Snowflake", "Postgres"] },
      {
        name: "Pipelines",
        tools: ["Boomi", "Airflow"],
      },
    ],
  },
];

export default function Tools() {
  return GROUPS.map((group) => (
    <div key={group.name} className={styles.toolGroup}>
      <h3>{group.name}</h3>
      <dl>
        {group.domains.map((domain) => (
          <div key={domain.name}>
            <dt>{domain.name}</dt>
            <dd>
              <ul className={styles.tools} data-solid={group.solid}>
                {domain.tools.map((tool) => (
                  <li key={tool}>{tool}</li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  ));
}
