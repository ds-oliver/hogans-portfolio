import styles from "./home.module.css";

const GROUPS = [
  {
    name: "Built and supported in production",
    solid: true,
    domains: [
      { name: "Platforms", tools: ["Databricks", "SQL Server and T-SQL", "Oracle", "Power BI"] },
      { name: "Pipelines", tools: ["Python", "SQL"] },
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
        tools: ["Reconciliation queries", "Row and aggregate checks", "Exception reporting"],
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
        tools: ["Boomi", "Azure DevOps", "Airflow", "Incremental and full-load patterns"],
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
