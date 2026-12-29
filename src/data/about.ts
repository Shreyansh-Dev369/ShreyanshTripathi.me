export type AboutSnapshotRow = {
  label: string;
  value: string;
};

export type EngineeringPrinciple = {
  index: string;
  title: string;
  description: string;
};

export const heroDisciplines = [
  { index: "01", label: "AI & ML Systems" },
  { index: "02", label: "Backend Architecture" },
  { index: "03", label: "Full-Stack Products" },
] as const;

export const heroDossierRows: readonly AboutSnapshotRow[] = [
  { label: "Base", value: "Mumbai, India" },
  { label: "Study", value: "B.Sc. Computer Science" },
  { label: "Focus", value: "AI/ML · Systems · Web" },
  { label: "Domain", value: "shreyanshtripathi.me" },
];

export const aboutSnapshot: readonly AboutSnapshotRow[] = [
  { label: "Discipline", value: "Computer Science" },
  { label: "Primary Role", value: "AI/ML Engineer" },
  { label: "Location", value: "Mumbai, India" },
  { label: "Interests", value: "Open Source · AI Research" },
];

export const aboutLead =
  "I am a Computer Science undergraduate focused on turning machine learning ideas and solid backend engineering into software people can actually use.";

export const aboutParagraphs: readonly string[] = [
  "My work sits at the intersection of AI/ML engineering and full-stack development. I enjoy taking a project all the way from data preparation and model logic to clean APIs, structured databases, and responsive interfaces — so the intelligence is backed by reliable engineering rather than left inside a notebook.",
  "Outside of building applications, I care deeply about understanding how scalable systems hold up in practice, sharpening my foundations in backend architecture, and contributing to the open-source ecosystem as I keep learning.",
];

export const engineeringPrinciples: readonly EngineeringPrinciple[] = [
  {
    index: "01",
    title: "Understand the problem first",
    description:
      "Before reaching for a model or framework, I map the constraint, the data that exists, and what a useful outcome needs to look like.",
  },
  {
    index: "02",
    title: "Design reliable systems",
    description:
      "Good ideas break down without structure. I prioritize clear API boundaries, typed data flows, validation, and predictable failure states.",
  },
  {
    index: "03",
    title: "Build useful software",
    description:
      "Complexity belongs under the hood. I aim for calm, maintainable software that solves a real need and stays easy to reason about over time.",
  },
];
