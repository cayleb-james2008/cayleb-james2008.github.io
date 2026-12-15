// Site content for cayleb-james2008.github.io: the single source of truth for index.html, resume.html, the PDF and the share card.
// Run: node scripts/build.mjs. Copy rules: COPY-RULES.md.

export const SITE = "https://cayleb-james2008.github.io";

export const identity = {
  name: "Cayleb Alvarez-James",
  // One sentence. Approved by Cayleb 2026-12-15.
  role: "I build AI systems and agentic infrastructure that anyone can actually use, no matter how technical they are.",
  location: "Middletown, Connecticut, USA",
  email: "caylebalvarezjames@gmail.com",
  github: { label: "github.com/cayleb-james2008", href: "https://github.com/cayleb-james2008" },
};

export const PDF = { href: "/Cayleb-Alvarez-James-Resume.pdf", name: "Cayleb-Alvarez-James-Resume.pdf" };

// Projects shown on the page, in this order. Plates have a live demo; a card is a repository link with one honest line.
// Cayleb's decision 2026-12-15: Ergon, Fleet and OpenRow are the three featured projects (this replaces the earlier Ergon-only rule).
export const demos = [
  {
    kind: "plate",
    name: "Ergon",
    label: "Personal AI work agent",
    demo: SITE + "/ergon/",
    repo: "https://github.com/cayleb-james2008/ergon",
  },
  {
    // Interactive harness map built from the Fleet repo. Lives in this repo (fleet-demo/), so it goes live when this branch is merged.
    kind: "plate",
    local: true,
    name: "Fleet",
    label: "Self-improving agent harness",
    demo: SITE + "/fleet-demo/",
    repo: "https://github.com/cayleb-james2008/fleet",
  },
  {
    // The repository is named open-ro. Cayleb calls it OpenRow.
    kind: "card",
    name: "OpenRow",
    label: "Shared workflow vault for Roblox development",
    repo: "https://github.com/cayleb-james2008/open-ro",
  },
];

// Names with links and one short line, for the PDF.
export const pdfProjects = [
  { name: "Ergon", href: "https://github.com/cayleb-james2008/ergon", line: "Personal AI work agent that asks before it acts." },
  { name: "Fleet", href: "https://github.com/cayleb-james2008/fleet", line: "Shared harness for coding agents with a self-improvement loop." },
  { name: "OpenRow", href: "https://github.com/cayleb-james2008/open-ro", line: "Shared workflow vault for Roblox development." },
];

// TODO(Cayleb): confirm the real start date of "Independent" (it says Oct 2025, but the earliest public repo is Nov 2026) and what came before Nov 2026.
// TODO(Cayleb): confirm RHL is the furniture employer (it is listed as RHL, Sep 2026 to Dec 2026) and add concrete bullets.
// TODO(Cayleb): target role line.
export const experience = [
  { date: "Oct 2025 to Present", org: "Independent", line: "Building Ergon (AI work agent for employees, in development, no customer yet), Fleet (shared harness for coding agents) and OpenRow (workflow vault for Roblox)." },
  { date: "Sep 2026 to Dec 2026", org: "Furniture Installer, RHL", line: "Furniture installation work." },
  { date: "Summer 2026", org: "David Cooke Plaster Co.", line: "Plaster work." },
  { date: "2024 to 2026", org: "Dunkin’", line: "Crew." },
  { date: "Summer 2024", org: "Tommy’s Pizza", line: "Crew." },
];

export const education = {
  school: "Portland High School, Portland, Connecticut",
  date: "Graduated 2026",
  detail: "Coursework: Cybersecurity; AP Computer Science. Wrestling Team Captain, two years.",
};
