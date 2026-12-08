import { ArrowUpRight } from "lucide-react";
import { Logo } from "@/components/logos/logo";
import { LOGOS, type LogoName, type Project } from "@/content";
import { ReleaseScrubber } from "@/sections/ReleaseScrubber";

const STACK_LOGO: Record<string, LogoName | undefined> = { Rust: "rust", TypeScript: "typescript", React: "react", SQLite: "sqlite", Luau: "roblox" };

export function StackList({ stack }: { stack: string[] }) {
  return (
    <ul className="flex flex-wrap items-center gap-x-5 gap-y-2" aria-label="Stack">
      {stack.map((s) => {
        const l = STACK_LOGO[s];
        return (
          <li key={s} className="flex items-center gap-2 text-[15px] text-ink-2">
            {l && <Logo name={l} height={LOGOS[l].w > 300 ? 16 : 20} />}
            {s}
          </li>
        );
      })}
    </ul>
  );
}

export function ProjectLinks({ p, page = true }: { p: Project; page?: boolean }) {
  const a = "inline-flex min-h-11 items-center gap-1.5 text-[16px] text-ink-2 outline-none hover:text-ink focus-visible:ring-2 focus-visible:ring-blue sm:min-h-9";
  return (
    <div className="flex flex-wrap gap-x-6 gap-y-1">
      {page && <a className={`${a} !text-ink font-medium underline decoration-blue decoration-2 underline-offset-[6px]`} href={p.page}>Read the project <ArrowUpRight className="size-4" aria-hidden /></a>}
      {p.demo && <a className={a} href={`/apps/?app=${p.key === "openro" ? "OpenRO" : p.name}`}>Try it in your browser <ArrowUpRight className="size-4" aria-hidden /></a>}
      <a className={a} href={p.repo} target="_blank" rel="noreferrer noopener">GitHub <ArrowUpRight className="size-4" aria-hidden /></a>
      <a className={a} href={`${p.repo}/releases/latest`} target="_blank" rel="noreferrer noopener">Latest release <ArrowUpRight className="size-4" aria-hidden /></a>
    </div>
  );
}

/** One project on the Work page: the story on one side, the release scrubber on the other. */
export function ProjectBlock({ p, flip }: { p: Project; flip?: boolean }) {
  return (
    <article aria-labelledby={`${p.key}-title`} className="grid items-center gap-10 border-t border-hairline py-14 lg:grid-cols-2 lg:gap-16 lg:py-20">
      <div className={flip ? "grid content-center gap-5 lg:order-2" : "grid content-center gap-5"}>
        <h2 id={`${p.key}-title`} className="t-h2">{p.name}</h2>
        <p className="max-w-[48ch] text-[18px] leading-[1.55] text-ink-2">{p.pitch}</p>
        <StackList stack={p.stack} />
        <ProjectLinks p={p} />
      </div>
      <ReleaseScrubber project={p.key} />
    </article>
  );
}
