/* Professional projects shown in the Lab section's "Work" tab. Facts mirror the résumé. */

export type WorkProject = {
  id: string;
  kinds: string;
  where: string;
  title: string;
  line: string;
  stack: string[];
};

export const workProjects: WorkProject[] = [
  {
    id: "01",
    kinds: "AI · DATA",
    where: "Gestion Zagora",
    title: "AI workflow pipelines",
    line: "LLMs and MCP tooling that extract, transform and validate ERP, API and spreadsheet data into BigQuery.",
    stack: ["Python", "LLMs", "MCP", "BigQuery"],
  },
  {
    id: "02",
    kinds: "APPS",
    where: "Gestion Zagora",
    title: "Leasing application",
    line: "One workflow tool for unit availability, lease status and renewals, on Google Cloud Run.",
    stack: ["TypeScript", "Cloud Run", "BigQuery"],
  },
  {
    id: "03",
    kinds: "DATA",
    where: "Gestion Zagora",
    title: "BigQuery data platform",
    line: "Partitioned models, historical snapshots and reporting layers across thousands of units.",
    stack: ["SQL", "BigQuery", "ETL/ELT"],
  },
  {
    id: "04",
    kinds: "DATA · APPS",
    where: "Gestion Zagora",
    title: "Automated management reports",
    line: "Report-generation apps with scheduled refreshes and consistent metrics.",
    stack: ["TypeScript", "SQL", "Scheduling"],
  },
  {
    id: "05",
    kinds: "AI · APPS",
    where: "Personal",
    title: "AI study assistant",
    line: "Upload a document, get a concise summary and audio-style learning content.",
    stack: ["Django", "Python", "AI"],
  },
  {
    id: "06",
    kinds: "QUALITY",
    where: "Project",
    title: "API quality lab",
    line: "REST API testing with unit and behaviour-driven suites, static and dynamic analysis; 10+ defects found.",
    stack: ["Python", "Gherkin", "SonarQube"],
  },
];
