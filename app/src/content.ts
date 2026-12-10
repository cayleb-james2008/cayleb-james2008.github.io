// Site content and metadata for cayleb-james2008.github.io.

export const identity = {
  name: "Cayleb Alvarez-James",
  role: "Building simple, autonomous AI tools.",
  location: "Middletown, Connecticut, USA",
  email: "caylebalvarezjames@gmail.com",
  links: [
    { label: "github.com/cayleb-james2008", href: "https://github.com/cayleb-james2008" },
    { label: "cayleb-james2008.github.io", href: "https://cayleb-james2008.github.io/" },
  ],
};

export const PDF = {
  href: "/Cayleb-Alvarez-James-Resume.pdf",
  name: "Cayleb-Alvarez-James-Resume.pdf",
  size: "PDF",
  note: "this page as a PDF",
};

export type QA = { q: string; a: string[]; link?: { label: string; href: string } };
export const qa: QA[] = [
  {
    q: "Focus",
    a: [
      "Local-first developer tools and agent infrastructure in Rust and TypeScript: Open-Ro, OpenBell, Fleet, and Ergon.",
    ],
  },
  {
    q: "Verification and reliability",
    a: [
      "Automated test suites, isolated workspaces, and replay checks gate every change before release.",
    ],
  },
  {
    q: "Multi-agent workflow design",
    a: [
      "Complex engineering work splits across specialized agents in isolated git worktrees coordinated over a shared message board, with separate verification before changes land.",
    ],
  },
  {
    q: "Current projects",
    a: [
      "Open-Ro (Roblox Studio IDE and game-shipping QA playbook), OpenBell (Kalshi v2 research and execution terminal), Fleet (shared multi-agent harness across Antigravity, Claude Code & Desktop, OpenCode, and Codex), and Ergon (self-hosted personal workforce agent platform).",
    ],
    link: { label: "Browse all projects", href: "/projects/" },
  },
  {
    q: "Research interests",
    a: [
      "Self-improving agent loops that replay candidate changes against recorded cases before promotion, and weight-space model editing where a larger model adapts a smaller model's weights for a task.",
    ],
  },
];

export const experience = [
  {
    date: "Oct 2025 to Present",
    org: "Independent",
    bullets: [
      "Building Open-Ro, OpenBell, Fleet, and Ergon in Rust and TypeScript.",
          ],
  },
  {
    date: "Sep 2026 to Present",
    org: "Furniture Installer · a Connecticut furniture company",
    bullets: [
      "Furniture installation work, full-time.",
    ],
  },
];

export type Project = {
  name: string;
  kind: string;
  stack: string;
  repo?: string;
  repoPrivate?: boolean;
  figure?: string;
  status: string;
  steps: { title: string; sub: string }[];
  stepsLead: string;
  lead: string;
  capture?: Capture;
  chart?: Chart;
  bullets: string[];
  demo?: string;
};
export type Capture = { src: string; alt: string; label: string; spec: string };
export type Chart = { rows: { name: string; value: number; display: string }[]; caption: string; label: string; sqrt?: boolean };
export const captureTitle = "Open the full-resolution capture";
export const openDemoLabel = "open the live demo ↓";
export const chartHead = { left: "stated numbers", right: "from the resume" };
export const stepsHead = { left: "how it works", right: "from the resume description" };

export const projects: Project[] = [];

export type ProductPage = { name: string; href: string; pitch?: string; img?: string; darkImg?: string; alt?: string };
export const productPageLink = "open ↗";
export const productPages: ProductPage[] = [
  {
    name: "Open-Ro",
    href: "/projects/openro.html",
    pitch: "Single-binary Rust and React IDE for Roblox Studio paired with an active game-shipping playbook and deterministic QA toolchain.",
    img: "/assets/projects/captures/openro-v1300-light.png",
    darkImg: "/assets/projects/captures/openro-v1300-dark.png",
    alt: "Open-Ro workspace showing Explorer, Studio thread, and Luau code workbench.",
  },
  {
    name: "OpenBell",
    href: "/projects/openbell.html",
    pitch: "Trading research and Kalshi v2 terminal in Rust, with risk limits and a kill switch.",
    img: "/assets/projects/captures/openbell-v0360-light.png",
    darkImg: "/assets/projects/captures/openbell-v0360-dark.png",
    alt: "OpenBell research workbench showing live market tape, risk rails, and shadow runner.",
  },
  {
    name: "Fleet",
    href: "/projects/fleet.html",
    pitch: "Shared harness across Antigravity, Claude Code & Desktop, OpenCode, and Codex (v3.2.2), with Trust Pyramid fleet audit, efficiency-gated self-improvement, and an OpenCode GUI panel.",
    img: "/assets/projects/captures/fleet-v1310-light.png",
    darkImg: "/assets/projects/captures/fleet-v1310-dark.png",
    alt: "Fleet sidebar showing triage inbox, gate readiness, and swarm worktree controls.",
  },
  {
    name: "Ergon",
    href: "/projects/ergon.html",
    pitch: "Personal work agents for employees, written in Rust and React.",
    img: "/assets/projects/captures/ergon-v0400-light.png",
    darkImg: "/assets/projects/captures/ergon-v0400-dark.png",
    alt: "Ergon workspace in the browser.",
  },
];

export const skills = [
  { group: "Languages", items: ["Python", "TypeScript", "JavaScript", "Rust", "Luau", "HTML/CSS"] },
  { group: "Tools", items: ["React", "Tauri", "SQLite", "Git/GitHub", "Linux"] },
];

export const additional = [
  { org: "David Cooke Plaster Co.", role: "Plaster Work", date: "Summer 2026" },
  { org: "Dunkin’", role: "Crew", date: "2024 to 2026" },
  { org: "Tommy’s Pizza", role: "Crew", date: "Summer 2024" },
];

export const education = {
  school: "Portland High School, Portland, Connecticut",
  date: "Graduated 2026",
  detail:
    "Coursework: Cybersecurity; AP Computer Science. Leadership: Wrestling Team Captain, Portland Highlanders, two years.",
};

export const colophon = {
  line: "Press Cmd+K to jump around.",
};

export type LiveDemo = {
  key: string;
  tag: string;
  title: string;
  blurb: string;
  url: string;
  img: string;
  darkImg?: string;
  page: string;
  repo: string;
  storagePrefix?: string;
  action: string;
  provenance: { label: string; text: string }[];
};

export const demoWords = {
  count: "in your browser",
  running: "running",
  idle: "open",
  eyebrow: "runs in your browser",
  tryIt: "",
  provenance: "",
  noCalls: "",
};

export const liveDemos: LiveDemo[] = [
  {
    key: "OpenRO",
    tag: "01",
    title: "Open-Ro",
    blurb: "Browser workspace preview of Open-Ro's Studio explorer, Luau diffs, and local place engine.",
    url: "/demos/open-ro/",
    img: "/assets/projects/captures/openro-v1300-light.png",
    darkImg: "/assets/projects/captures/openro-v1300-dark.png",
    page: "/projects/openro.html",
    repo: "https://github.com/cayleb-james2008/open-ro",
    storagePrefix: "openro",
    action: "",
    provenance: [],
  },
  {
    key: "Fleet",
    tag: "02",
    title: "Fleet",
    blurb: "Browser simulation of Fleet's agent board and triage inbox.",
    url: "/demos/fleet/",
    img: "/assets/projects/captures/fleet-v1310-light.png",
    darkImg: "/assets/projects/captures/fleet-v1310-dark.png",
    page: "/projects/fleet.html",
    repo: "https://github.com/cayleb-james2008/fleet",
    storagePrefix: "fleet",
    action: "",
    provenance: [],
  },
  {
    key: "Ergon",
    tag: "03",
    title: "Ergon",
    blurb: "Typed browser preview of Ergon's workspace, approvals, and workflow tools (no voice, no backend).",
    url: "/demos/ergon/",
    img: "/assets/projects/captures/ergon-v0400-light.png",
    darkImg: "/assets/projects/captures/ergon-v0400-dark.png",
    page: "/projects/ergon.html",
    repo: "https://github.com/cayleb-james2008/ergon",
    storagePrefix: "ergon",
    action: "",
    provenance: [],
  },
];

export const NAV = [
  { id: "summary", label: "about", via: "1" },
  { id: "experience", label: "experience", via: "5" },
  { id: "projects", label: "projects", via: "3" },
  { id: "live-demos", label: "demos", via: "4" },
  { id: "skills", label: "skills", via: "6" },
  { id: "additional", label: "additional", via: "6" },
  { id: "education", label: "education", via: "6" },
] as const;
