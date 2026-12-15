// Site content for cayleb-james2008.github.io: the single source of truth for index.html, resume.html, the PDF and the share card.
// Run: node scripts/build.mjs. Copy rules: COPY-RULES.md.

export const SITE = "https://cayleb-james2008.github.io";

export const identity = {
  name: "Cayleb Alvarez-James",
  // Two sentences at most. Candidates considered (Cayleb approves the final line):
  //   A. "I build AI agent software. Ergon gives every employee a work agent that asks before it acts."   <- used
  //   B. "I build Ergon, an AI work agent that asks before it acts."
  //   C. "I build AI tools in Rust and React. Right now: Ergon, a work agent for every employee that asks before it acts."
  role: "I build AI agent software. Ergon gives every employee a work agent that asks before it acts.",
  location: "Middletown, Connecticut, USA",
  email: "caylebalvarezjames@gmail.com",
  github: { label: "github.com/cayleb-james2008", href: "https://github.com/cayleb-james2008" },
};

export const PDF = { href: "/Cayleb-Alvarez-James-Resume.pdf", name: "Cayleb-Alvarez-James-Resume.pdf" };

// Projects with a working public demo, shown on the page in this order. One short label each, no paragraphs.
// Fleet is left out: its only demo is a stale build. Anything else without a current public demo is also left out.
export const demos = [
  {
    name: "Ergon",
    label: "Personal AI work agent",
    demo: SITE + "/ergon/",
    repo: "https://github.com/cayleb-james2008/ergon",
  },
];

// Names with links for the PDF only. Names only, no descriptions.
export const pdfProjects = [
  { name: "Ergon", href: "https://github.com/cayleb-james2008/ergon" },
  { name: "Fleet", href: "https://github.com/cayleb-james2008/fleet" },
];

// TODO(Cayleb): confirm the real start date of "Independent" (it says Oct 2025, but the earliest public repo is Nov 2026) and what came before Nov 2026.
// TODO(Cayleb): the furniture job ended because you quit. Add the END MONTH ("Sep 2026 to <Month Year>"), the employer's name (is it RHL?) and concrete bullets.
// TODO(Cayleb): target role line.
export const experience = [
  { date: "Oct 2025 to Present", org: "Independent", line: "Building Ergon, an AI work agent for employees (Rust, React). In development; not yet installed at a customer company." },
  { date: "Sep 2026", org: "Furniture Installer, a Connecticut furniture company (past role)", line: "Furniture installation work." },
  { date: "Summer 2026", org: "David Cooke Plaster Co.", line: "Plaster work." },
  { date: "2024 to 2026", org: "Dunkin’", line: "Crew." },
  { date: "Summer 2024", org: "Tommy’s Pizza", line: "Crew." },
];

export const education = {
  school: "Portland High School, Portland, Connecticut",
  date: "Graduated 2026",
  detail: "Coursework: Cybersecurity; AP Computer Science. Wrestling Team Captain, two years.",
};
