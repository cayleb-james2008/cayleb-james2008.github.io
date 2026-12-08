import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { useTheme } from "@/chrome/theme";
import { Logo } from "@/components/logos/logo";
import { LOGOS, projects, type LogoName } from "@/content";
import { frameSrc, releases, versionLabel } from "@/releases";
import { cn } from "@/lib/utils";

const STACK_LOGO: Record<string, LogoName | undefined> = { Rust: "rust", TypeScript: "typescript", React: "react", SQLite: "sqlite", Luau: "roblox" };

// Sticky showcase: the left column scrolls through the four projects, the right frame stays in view and shows the newest real capture of
// whichever one is being read (Aceternity's sticky scroll reveal, built on IntersectionObserver). Under 1024 px each project carries its own frame.
export function ProjectShowcase() {
  const { theme } = useTheme();
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(Number(e.target.getAttribute("data-i"))); }),
      { rootMargin: "-42% 0px -50% 0px" },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  const shot = (i: number) => {
    const p = projects[i];
    const list = releases[p.key];
    return frameSrc(p.key, list[list.length - 1], theme);
  };

  return (
    <div className="grid gap-x-16 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <div className="grid">
        {projects.map((p, i) => {
          const list = releases[p.key];
          const latest = versionLabel(list[list.length - 1]);
          return (
            <article
              key={p.key}
              ref={(el) => { refs.current[i] = el; }}
              data-i={i}
              className="grid content-center gap-5 border-t border-hairline py-12 lg:min-h-[64vh] lg:py-14"
            >
              <img src={shot(i)} alt={p.alt} width={1280} height={800} loading="lazy" decoding="async" className="aspect-[16/10] w-full rounded-[14px] border border-hairline object-cover object-top lg:hidden" />
              <h3 className="t-h3">{p.name}</h3>
              <p className="max-w-[46ch] text-[17px] leading-[1.55] text-ink-2">{p.pitch}</p>
              <ul className="flex flex-wrap items-center gap-x-4 gap-y-2" aria-label={`${p.name} stack`}>
                {p.stack.map((s) => {
                  const l = STACK_LOGO[s];
                  return (
                    <li key={s} className="flex items-center gap-2 text-[15px] text-ink-2">
                      {l && <Logo name={l} height={LOGOS[l].w > 300 ? 16 : 20} />}
                      {s}
                    </li>
                  );
                })}
              </ul>
              <p className="nums text-[15px] text-ink-2">Newest capture: <span className="font-mono text-[14px] text-ink">{latest}</span></p>
              <div className="flex flex-wrap gap-x-6 gap-y-1">
                <a className="inline-flex min-h-11 items-center gap-1.5 text-[16px] font-medium text-ink underline decoration-blue decoration-2 underline-offset-[6px] outline-none focus-visible:ring-2 focus-visible:ring-blue sm:min-h-9" href={p.page}>
                  Read the project <ArrowUpRight className="size-4" aria-hidden />
                </a>
                <a className="inline-flex min-h-11 items-center gap-1.5 text-[16px] text-ink-2 outline-none hover:text-ink focus-visible:ring-2 focus-visible:ring-blue sm:min-h-9" href={p.repo} target="_blank" rel="noreferrer noopener">
                  GitHub <ArrowUpRight className="size-4" aria-hidden />
                </a>
              </div>
            </article>
          );
        })}
      </div>
      <div className="relative hidden lg:block">
        <div className="sticky top-24 mt-24">
          <div className="relative aspect-[16/10] overflow-hidden rounded-[18px] border border-hairline bg-board shadow-lift">
            {projects.map((p, i) => (
              <img
                key={p.key}
                src={shot(i)}
                alt={i === active ? p.alt : ""}
                aria-hidden={i !== active}
                width={1280}
                height={800}
                loading="lazy"
                decoding="async"
                className={cn("absolute inset-0 size-full object-cover object-top opacity-0 transition-opacity duration-(--dur-swap) ease-(--ease-house)", i === active && "opacity-100")}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
