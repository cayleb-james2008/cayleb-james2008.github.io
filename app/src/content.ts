// Site content and metadata for cayleb-james2008.github.io. Every visible string lives here.
import type { ProjectKey } from "@/releases";

export const identity = {
  name: "Cayleb Alvarez-James",
  headline: "I orchestrate AI agents.",
  lead: "Websites, ads, IT admin and custom software for small businesses, delivered by one person with AI.",
  description: "Cayleb Alvarez-James orchestrates AI agents to build and run everything digital for small businesses: websites, ads, IT administration and custom software.",
  location: "Middletown, Connecticut, USA",
  email: "caylebalvarezjames@gmail.com",
  github: { label: "github.com/cayleb-james2008", href: "https://github.com/cayleb-james2008" },
  services: { label: "Services and pricing", href: "https://cayleb-james.pages.dev/" },
};

export const PDF = {
  href: "/Cayleb-Alvarez-James-Resume.pdf",
  name: "Cayleb-Alvarez-James-Resume.pdf",
};

/** The pages of the site. `match` is the path prefix that marks the page as current. */
export const NAV = [
  { label: "Work", href: "/work/", match: "/work/" },
  { label: "Apps", href: "/apps/", match: "/apps/" },
  { label: "Résumé", href: "/resume/", match: "/resume/" },
] as const;

/** Logo files in /assets/logos. `invert` marks the ones drawn in black that need to flip on a dark page. */
export type LogoName =
  | "google-ads" | "meta" | "google-workspace" | "microsoft" | "claude" | "github" | "cloudflare"
  | "rust" | "typescript" | "react" | "tauri" | "sqlite" | "python" | "git" | "linux" | "javascript" | "html5" | "roblox";
export const LOGOS: Record<LogoName, { label: string; w: number; h: number; invert?: boolean }> = {
  "google-ads": { label: "Google Ads", w: 256, h: 230 },
  meta: { label: "Meta", w: 256, h: 171 },
  "google-workspace": { label: "Google Workspace", w: 512, h: 66 },
  microsoft: { label: "Microsoft 365", w: 256, h: 256 },
  claude: { label: "Claude", w: 256, h: 257 },
  github: { label: "GitHub", w: 256, h: 250, invert: true },
  cloudflare: { label: "Cloudflare", w: 256, h: 117 },
  rust: { label: "Rust", w: 256, h: 256, invert: true },
  typescript: { label: "TypeScript", w: 256, h: 256 },
  react: { label: "React", w: 256, h: 228 },
  tauri: { label: "Tauri", w: 256, h: 289 },
  sqlite: { label: "SQLite", w: 512, h: 228 },
  python: { label: "Python", w: 256, h: 255 },
  git: { label: "Git", w: 256, h: 256 },
  linux: { label: "Linux", w: 256, h: 295 },
  javascript: { label: "JavaScript", w: 256, h: 256 },
  html5: { label: "HTML and CSS", w: 256, h: 361 },
  roblox: { label: "Roblox", w: 24, h: 24, invert: true },
};

/** The platform band. Logos only. */
export const bandLogos: LogoName[] = [
  "google-ads", "meta", "google-workspace", "microsoft", "claude", "github", "cloudflare",
  "rust", "typescript", "react", "tauri", "sqlite", "python", "git", "linux",
];

/** What one orchestrator covers. */
export const deliver: { title: string; text: string; logos: LogoName[] }[] = [
  {
    title: "Websites",
    text: "Custom sites designed from your real brand material, never a template, and kept current by agents that make the changes you ask for.",
    logos: ["cloudflare", "html5", "typescript"],
  },
  {
    title: "Ads",
    text: "Google Ads campaigns built, launched and reported on, with Meta running alongside.",
    logos: ["google-ads", "meta"],
  },
  {
    title: "IT administration",
    text: "Remote accounts, licences, password resets and security reports for Google Workspace and Microsoft 365.",
    logos: ["google-workspace", "microsoft"],
  },
  {
    title: "Custom software",
    text: "Tools and agent systems taken from first prototype to shipped release. Fleet, Ergon, Open-Ro and OpenBell are mine.",
    logos: ["rust", "react", "tauri", "claude"],
  },
];

/** How the agents are run. */
export const method: { title: string; text: string }[] = [
  {
    title: "Nothing ships unchecked",
    text: "Automated test suites, isolated workspaces and replay checks gate every change before release.",
  },
  {
    title: "Specialists in parallel",
    text: "Complex work splits across specialized agents in isolated git worktrees, coordinated over a shared message board, with separate verification before changes land.",
  },
  {
    title: "Loops that improve themselves",
    text: "Self-improving agent loops replay candidate changes against recorded cases before promotion.",
  },
];

export type Experience = {
  date: string;
  org: string;
  bullets: string[];
};
export const experience: Experience[] = [
  {
    date: "Oct 2025 to Present",
    org: "Independent",
    bullets: [
      "Orchestrating AI agents to build and run websites, ads, IT administration and custom software for small businesses.",
      "Building Open-Ro, OpenBell, Fleet and Ergon in Rust and TypeScript.",
    ],
  },
  {
    date: "Sep 2026 to Present",
    org: "Furniture Installer, a Connecticut furniture company",
    bullets: [
      "Furniture installation work, full-time.",
      "Asked to make a 57-page booth installation manual readable. Rebuilt it with Claude as a 25-page step-by-step guide, then turned the method into a reusable skill.",
    ],
  },
];

export const boothExample = {
  title: "A 57-page manual, rebuilt as a 25-page guide",
  text: "The installation manual for a booth was all drawings and part codes, with no written steps. I rebuilt it with Claude as a step-by-step guide that lists the bolts and tools first, says what to do in plain words, warns about what the drawings leave out and ends each step with a checkpoint. The method is now a reusable skill.",
  before: {
    src: "/assets/examples/booth-before.png",
    alt: "Two pages of the original manual: line drawings, part codes and a hex key icon, with no written instructions.",
    caption: "Before: manual pages 17 and 18",
    width: 1624,
    height: 1074,
  },
  after: {
    src: "/assets/examples/booth-after.png",
    alt: "Step 9 of the new guide: bolts and tools listed, two written actions, a warning about what the manual does not show, a checkpoint, and the drawings.",
    caption: "After: step 9 of the guide",
    width: 1614,
    height: 946,
  },
  credit: "Original drawings are from the manufacturer's manual.",
  link: { label: "The skill on GitHub", href: "https://github.com/cayleb-james2008/cayleb-james2008/tree/main/skills" },
};

export const skills: { group: string; items: { name: string; logo?: LogoName }[] }[] = [
  {
    group: "Languages",
    items: [
      { name: "Python", logo: "python" },
      { name: "TypeScript", logo: "typescript" },
      { name: "JavaScript", logo: "javascript" },
      { name: "Rust", logo: "rust" },
      { name: "Luau", logo: "roblox" },
      { name: "HTML/CSS", logo: "html5" },
    ],
  },
  {
    group: "Tools",
    items: [
      { name: "React", logo: "react" },
      { name: "Tauri", logo: "tauri" },
      { name: "SQLite", logo: "sqlite" },
      { name: "Git/GitHub", logo: "github" },
      { name: "Linux", logo: "linux" },
    ],
  },
  {
    group: "Platforms",
    items: [
      { name: "Google Ads", logo: "google-ads" },
      { name: "Meta", logo: "meta" },
      { name: "Google Workspace", logo: "google-workspace" },
      { name: "Microsoft 365", logo: "microsoft" },
    ],
  },
];

export const additional = [
  { org: "David Cooke Plaster Co.", role: "Plaster Work", date: "Summer 2026" },
  { org: "Dunkin’", role: "Crew", date: "2024 to 2026" },
  { org: "Tommy’s Pizza", role: "Crew", date: "Summer 2024" },
];

export const education = {
  school: "Portland High School, Portland, Connecticut",
  date: "Graduated 2026",
  detail: "Coursework: Cybersecurity; AP Computer Science. Leadership: Wrestling Team Captain, Portland Highlanders, two years.",
};

export type Project = {
  key: ProjectKey;
  name: string;
  pitch: string;
  detail: string[];
  stack: string[];
  alt: string;
  demo?: string;
  repo: string;
  page: string;
};
export const projects: Project[] = [
  {
    key: "fleet",
    name: "Fleet",
    pitch: "Cross-harness multi-agent swarm and recursive self-improvement orchestration plugin with live board telemetry, gate tracking, forensic traces and git worktree diffs.",
    detail: [
      "Fleet is the control center for multi-agent work across Antigravity, OpenCode, Claude Code and Hermes.",
      "Every agent works in its own git worktree, a triage inbox shows what needs a person, and gates track what is ready to land.",
    ],
    stack: ["Rust", "TypeScript", "React"],
    alt: "Fleet sidebar showing triage inbox, gate readiness and swarm worktree controls.",
    demo: "/demos/fleet/",
    repo: "https://github.com/cayleb-james2008/fleet",
    page: "/projects/fleet.html",
  },
  {
    key: "ergon",
    name: "Ergon",
    pitch: "Self-hosted Rust and React personal workforce agent platform that learns employee workflows, builds sandboxed tools and gates consequential actions behind desktop or phone approvals.",
    detail: [
      "Ergon learns each employee's workflow and existing tools, then turns them into sandbox-tested tools that any agent on the platform can reuse.",
      "Non-technical staff describe tasks in plain English while consequential actions (deletions, outbound messages, new tool installs) wait for an approval tap on desktop or /phone.",
      "Ergon compiles to a single Rust binary with an embedded React UI and is in active development.",
    ],
    stack: ["Rust", "React", "SQLite"],
    alt: "Ergon workspace in the browser.",
    demo: "/demos/ergon/",
    repo: "https://github.com/cayleb-james2008/ergon",
    page: "/projects/ergon.html",
  },
  {
    key: "openro",
    name: "Open-Ro",
    pitch: "Single-binary Rust and React IDE for Roblox Studio with Luau typechecking, unified diffs, snapshot rollback, live Studio sync and a headless Lune runtime sandbox.",
    detail: [
      "Open-Ro is an AI IDE for Roblox Studio, written in Rust and React, with Luau diffs, snapshot rollback and live Studio sync.",
    ],
    stack: ["Rust", "React", "Luau"],
    alt: "Open-Ro workspace showing Explorer, Studio thread and Luau code workbench.",
    demo: "/demos/open-ro/",
    repo: "https://github.com/cayleb-james2008/open-ro",
    page: "/projects/openro.html",
  },
  {
    key: "openbell",
    name: "OpenBell",
    pitch: "Single-binary Rust trading research and Kalshi v2 terminal with L2 orderbook analysis, walk-forward screening, a shadow runner and fail-closed risk rails.",
    detail: [
      "OpenBell is a trading research workbench and Kalshi v2 terminal in Rust, with risk limits and a kill switch.",
    ],
    stack: ["Rust", "TypeScript"],
    alt: "OpenBell research workbench showing live market tape, risk rails and shadow runner.",
    repo: "https://github.com/cayleb-james2008/openbell",
    page: "/projects/openbell.html",
  },
];

export type LiveDemo = {
  key: string;
  title: string;
  blurb: string;
  url: string;
  page: string;
  repo: string;
  storagePrefix?: string;
};
export const liveDemos: LiveDemo[] = [
  {
    key: "Fleet",
    title: "Fleet",
    blurb: "The agent board and triage inbox, running in your browser.",
    url: "/demos/fleet/",
    page: "/projects/fleet.html",
    repo: "https://github.com/cayleb-james2008/fleet",
    storagePrefix: "fleet",
  },
  {
    key: "Ergon",
    title: "Ergon",
    blurb: "The workspace, approvals and workflow tools, running in your browser.",
    url: "/demos/ergon/",
    page: "/projects/ergon.html",
    repo: "https://github.com/cayleb-james2008/ergon",
    storagePrefix: "ergon",
  },
  {
    key: "OpenRO",
    title: "Open-Ro",
    blurb: "The Studio explorer, Luau diffs and local place engine, running in your browser.",
    url: "/demos/open-ro/",
    page: "/projects/openro.html",
    repo: "https://github.com/cayleb-james2008/open-ro",
    storagePrefix: "openro",
  },
];
