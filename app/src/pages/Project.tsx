import { ArrowLeft } from "lucide-react";
import { projects } from "@/content";
import { ProjectLinks, StackList } from "@/sections/ProjectBlock";
import { ReleaseScrubber } from "@/sections/ReleaseScrubber";

export function ProjectPage({ slug }: { slug: string }) {
  const p = projects.find((x) => x.page.endsWith(`/${slug}.html`)) ?? projects[0];
  const others = projects.filter((x) => x.key !== p.key);
  return (
    <>
      <section aria-labelledby="project-title" className="wrap pt-[clamp(28px,4vw,64px)]">
        <a href="/work/" className="inline-flex min-h-11 items-center gap-1.5 text-[15px] text-ink-2 outline-none hover:text-ink focus-visible:ring-2 focus-visible:ring-blue sm:min-h-9">
          <ArrowLeft className="size-4" aria-hidden /> All work
        </a>
        <div className="mt-4 grid gap-6 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-16">
          <h1 id="project-title" className="t-display">{p.name}</h1>
          <div className="grid content-end gap-4">
            <p className="text-[18px] leading-[1.55] text-ink">{p.pitch}</p>
            <StackList stack={p.stack} />
          </div>
        </div>
      </section>
      <section aria-label={`${p.name} releases`} className="wrap pt-12">
        <ReleaseScrubber project={p.key} eager />
      </section>
      <section aria-label={`About ${p.name}`} className="wrap grid gap-10 py-14 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-16 lg:py-20">
        <div className="grid max-w-[60ch] gap-5">
          {p.detail.map((d) => <p key={d} className="text-[19px] leading-[1.6] text-ink">{d}</p>)}
        </div>
        <ProjectLinks p={p} page={false} />
      </section>
      <section aria-label="More work" className="wrap border-t border-hairline py-12">
        <p className="mb-4 text-[15px] text-ink-2">More work</p>
        <ul className="flex flex-wrap gap-x-8 gap-y-2">
          {others.map((o) => (
            <li key={o.key}><a className="t-h3 inline-flex min-h-11 items-center underline decoration-hairline decoration-1 underline-offset-8 hover:decoration-blue focus-visible:ring-2 focus-visible:ring-blue" href={o.page}>{o.name}</a></li>
          ))}
        </ul>
      </section>
    </>
  );
}
