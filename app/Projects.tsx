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
    kinds: "SYSTEMS",
    where: "Project",
    title: "Operating System from Scratch",
    line: "A small OS written in C: an interactive shell, process scheduling, demand-paged memory management and a simple file system.",
    stack: ["C", "Linux", "Memory management", "Scheduling"],
  },
  {
    id: "02",
    kinds: "AI · NLP",
    where: "Project",
    title: "Document Classifier",
    line: "Transformer model that sorts business documents into categories and pulls out key fields, so files route themselves.",
    stack: ["Python", "PyTorch", "Hugging Face"],
  },
  {
    id: "03",
    kinds: "FULL-STACK",
    where: "Project",
    title: "Office Hours Scheduler",
    line: "A booking app where students reserve office-hour slots with TAs and professors: live availability, no double-booking, and email reminders.",
    stack: ["React", "Node.js", "PostgreSQL", "REST API"],
  },
  {
    id: "04",
    kinds: "AI · APPS",
    where: "Project",
    title: "Semantic Search Assistant",
    line: "Ask questions in plain language over a document collection: embeddings, vector search and an LLM that answers with sources.",
    stack: ["TypeScript", "Python", "Embeddings", "LLMs"],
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
