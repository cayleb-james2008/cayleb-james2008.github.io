import { InView } from "@/components/ui/in-view";
import { projects } from "@/content";
import { ProjectBlock } from "@/sections/ProjectBlock";

export function Work() {
  return (
    <>
      <section aria-labelledby="work-title" className="wrap pb-6 pt-[clamp(40px,6vw,96px)]">
        <h1 id="work-title" className="t-display max-w-[14ch]">Four products, shipped.</h1>
        <p className="t-lead mt-6 max-w-[52ch]">Each one has a scrubber of real captures from its releases. Drag it, or press play, to watch the product grow.</p>
      </section>
      <div className="wrap">
        {projects.map((p, i) => (
          <InView key={p.key}><ProjectBlock p={p} flip={i % 2 === 1} /></InView>
        ))}
      </div>
    </>
  );
}
