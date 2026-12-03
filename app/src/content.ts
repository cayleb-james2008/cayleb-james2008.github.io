// Site content and metadata for cayleb-james2008.github.io.

export const identity = {
  name: "Cayleb Alvarez-James",
  role: "Building single-binary Rust developer tools, trading research systems, and multi-agent infrastructure.",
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
      "I build local-first developer tools and agent infrastructure in Rust and TypeScript: Open-Ro, OpenBell, Fleet, and Ergon.",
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
      "Open-Ro (Roblox Studio IDE), OpenBell (Kalshi v2 research and execution terminal), Fleet (cross-harness multi-agent swarm and recursive self-improvement orchestration plugin), and Ergon (self-hosted personal workforce agent platform).",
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

export type Example = {
  shots: { src: string; alt: string; caption: string; width: number; height: number }[];
  credit: string;
  link: { label: string; href: string };
};

export const experience: { date: string; org: string; bullets: string[]; example?: Example }[] = [
  {
    date: "Oct 2025 to Present",
    org: "Independent",
    bullets: [
      "Building Open-Ro, OpenBell, Fleet, and Ergon in Rust and TypeScript.",
      "Designing single-binary local-first architectures, deterministic execution sandboxes, and automated E2E verification suites.",
    ],
  },
  {
    date: "Sep 2026 to Present",
    org: "Furniture Installer · a Connecticut furniture company",
    bullets: [
      "Furniture installation work, full-time.",
      "Asked to make a 57-page booth installation manual readable. Rebuilt it with Claude as a 25-page step-by-step guide, then turned the method into a reusable skill.",
    ],
    example: {
      shots: [
        {
          src: "/assets/examples/booth-before.png",
          alt: "Two pages of the original manual: line drawings, part codes and a hex key icon, with no written instructions.",
          caption: "Before: manual pages 17 and 18",
          width: 1624,
          height: 1074,
        },
        {
          src: "/assets/examples/booth-after.png",
          alt: "Step 9 of the new guide: bolts and tools listed, two written actions, a warning about what the manual does not show, a checkpoint, and the drawings.",
          caption: "After: step 9 of the guide",
          width: 1614,
          height: 946,
        },
      ],
      credit: "Original drawings are from the manufacturer's manual.",
      link: { label: "The skill on GitHub", href: "https://github.com/cayleb-james2008/cayleb-james2008/tree/main/skills" },
    },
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
    pitch: "Single-binary Rust and React IDE for Roblox Studio with Luau typechecking, unified diffs, snapshot rollback, live Studio sync, and a headless Lune runtime sandbox.",
    img: "/assets/projects/captures/openro-v1300-light.png",
    darkImg: "/assets/projects/captures/openro-v1300-dark.png",
    alt: "Open-Ro workspace showing Explorer, Studio thread, and Luau code workbench.",
  },
  {
    name: "OpenBell",
    href: "/projects/openbell.html",
    pitch: "Single-binary Rust trading research and Kalshi v2 terminal with L2 orderbook analysis, walk-forward screening, shadow runner, and fail-closed risk rails.",
    img: "/assets/projects/captures/openbell-v0360-light.png",
    darkImg: "/assets/projects/captures/openbell-v0360-dark.png",
    alt: "OpenBell research workbench showing live market tape, risk rails, and shadow runner.",
  },
  {
    name: "Fleet",
    href: "/projects/fleet.html",
    pitch: "Cross-harness multi-agent swarm and recursive self-improvement orchestration plugin with live board telemetry, gate tracking, forensic traces, and git worktree diffs.",
    img: "/assets/projects/captures/fleet-v1310-light.png",
    darkImg: "/assets/projects/captures/fleet-v1310-dark.png",
    alt: "Fleet sidebar showing triage inbox, gate readiness, and swarm worktree controls.",
  },
  {
    name: "Ergon",
    href: "/projects/ergon.html",
    pitch: "Self-hosted Rust and React personal workforce agent platform that learns employee workflows, builds sandboxed tools, and gates consequential actions via desktop or /phone approvals.",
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
    blurb: "Interactive browser simulation of Fleet's cross-harness multi-agent swarm board, triage inbox, and git worktree view.",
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
