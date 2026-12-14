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
    title: "LLM Data Ingestion Engine",
    line: "Turns messy ERP exports (Hopem, BuildingStack), APIs and spreadsheets into validated BigQuery tables — LLMs and MCP tools do the extraction, rules check the output.",
    stack: ["Python", "LLMs", "MCP", "BigQuery"],
  },
  {
    id: "02",
    kinds: "APPS",
    where: "Gestion Zagora",
    title: "Leasing Command Center",
    line: "One TypeScript app on Cloud Run where leasing teams see unit availability, lease status and renewals in a single place, instead of across systems.",
    stack: ["TypeScript", "Cloud Run", "BigQuery"],
  },
  {
    id: "03",
    kinds: "DATA",
    where: "Gestion Zagora",
    title: "Portfolio Data Warehouse",
    line: "The BigQuery backbone for thousands of residential units: partitioned tables, historical snapshots and reporting layers, tuned for cost and reliability.",
    stack: ["SQL", "Python", "BigQuery", "ETL/ELT"],
  },
  {
    id: "04",
    kinds: "DATA · APPS",
    where: "Gestion Zagora",
    title: "Self-Refreshing Management Reports",
    line: "Report-generation apps that rebuild on a schedule, so managers get the same trusted metrics every time without manual spreadsheet work.",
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
