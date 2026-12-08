import { ArrowUpRight } from "lucide-react";
import { Logo } from "@/components/logos/logo";
import { Marquee } from "@/components/magicui/marquee";
import SplitText from "@/components/reactbits/split-text";
import { Button } from "@/components/ui/button";
import { InView } from "@/components/ui/in-view";
import { bandLogos, boothExample, deliver, identity, method, PDF } from "@/content";
import { ProjectShowcase } from "@/sections/ProjectShowcase";
import { ReleaseScrubber } from "@/sections/ReleaseScrubber";

function Hero() {
  return (
    <section aria-labelledby="hero-title" className="wrap grid items-center gap-12 pb-[clamp(56px,7vw,112px)] pt-[clamp(28px,5vw,72px)] lg:min-h-[calc(100dvh-4rem)] lg:grid-cols-[minmax(0,6fr)_minmax(0,6fr)] lg:gap-14">
      <div className="grid content-center gap-7">
        <h1 id="hero-title" className="t-display" data-answers="1">
          <SplitText text={identity.headline} tag="span" splitType="words" effect="rise" textAlign="left" delay={70} duration={1} className="block" rootMargin="0px" trigger="load" />
        </h1>
        <p className="t-lead max-w-[34ch]" data-answers="3">{identity.lead}</p>
        <div className="flex flex-wrap items-center gap-3">
          <Button render={<a href="/work/" />} size="xl" className="min-w-40" data-answers-via="3">See the work</Button>
          <Button render={<a href={PDF.href} download={PDF.name} />} variant="outline" size="xl" data-answers="2">Download résumé</Button>
        </div>
        <p className="text-[15px] text-ink-2" data-answers="1">
          {identity.location}.{" "}
          <a className="link-quiet" href={`mailto:${identity.email}`}>{identity.email}</a>
        </p>
      </div>
      <ReleaseScrubber project="fleet" choices={["fleet", "ergon", "openro"]} eager beam />
    </section>
  );
}

function PlatformBand() {
  return (
    <Marquee role="region" aria-label="Platforms and tools" className="wrap logo-band logo-band-section [--duration:48s] [--gap:3.5rem] [mask-image:linear-gradient(to_right,transparent,black_7%,black_93%,transparent)]" repeat={4} pauseOnHover>
      {bandLogos.map((n) => (
        <div key={n} className="flex h-11 items-center">
          <Logo name={n} height={n === "google-workspace" || n === "sqlite" ? 26 : 34} />
        </div>
      ))}
    </Marquee>
  );
}

function Deliver() {
  return (
    <InView>
      <section aria-labelledby="deliver-title" className="wrap section-gap grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <h2 id="deliver-title" className="t-h2 self-start lg:sticky lg:top-28">Everything digital, from one orchestrator.</h2>
        <ul className="grid border-t border-hairline">
          {deliver.map((d) => (
            <li key={d.title} className="grid gap-4 border-b border-hairline py-8 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-start sm:gap-10">
              <div className="grid gap-3">
                <h3 className="t-h3">{d.title}</h3>
                <p className="max-w-[52ch] text-[17px] leading-[1.55] text-ink-2">{d.text}</p>
              </div>
              <div className="flex items-center gap-4 sm:pt-2">
                {d.logos.map((l) => <Logo key={l} name={l} height={l === "google-workspace" ? 18 : 26} />)}
              </div>
            </li>
          ))}
        </ul>
      </section>
    </InView>
  );
}

function Work() {
  return (
    <section aria-labelledby="work-title" className="wrap section-gap pt-0 sm:pt-0">
      <div className="mb-10 grid gap-4 md:mb-14">
        <h2 id="work-title" className="t-h2 max-w-[18ch]">Software I ship, release after release.</h2>
        <p className="t-lead max-w-[52ch]">Every picture is a screenshot of the running app. The scrubber at the top of the page walks through the real releases.</p>
      </div>
      <ProjectShowcase />
    </section>
  );
}

function Manual() {
  const b = boothExample;
  return (
    <InView>
      <section aria-labelledby="manual-title" className="wrap section-gap pt-0 sm:pt-0">
        <div className="mb-10 grid gap-4 md:mb-12">
          <h2 id="manual-title" className="t-h2 max-w-[20ch]">{b.title}.</h2>
          <p className="t-lead max-w-[62ch]">{b.text}</p>
        </div>
        <div className="grid items-start gap-5 md:grid-cols-2">
          {[b.before, b.after].map((s) => (
            <figure key={s.src} className="grid gap-3">
              <a href={s.src} target="_blank" rel="noreferrer noopener" aria-label={`Open full size. ${s.caption}`} className="block aspect-[3/2] overflow-hidden rounded-[14px] border border-hairline bg-white outline-none focus-visible:ring-2 focus-visible:ring-blue">
                <img src={s.src} alt={s.alt} width={s.width} height={s.height} loading="lazy" decoding="async" className="block size-full object-contain" />
              </a>
              <figcaption className="text-[15px] font-medium text-ink">{s.caption}</figcaption>
            </figure>
          ))}
        </div>
        <p className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-1 text-[15px] text-ink-2">
          {b.credit}
          <a className="link-quiet inline-flex min-h-11 items-center gap-1 sm:min-h-8" href={b.link.href} target="_blank" rel="noreferrer noopener">{b.link.label} <ArrowUpRight className="size-3.5" aria-hidden /></a>
        </p>
      </section>
    </InView>
  );
}

function Method() {
  return (
    <InView>
      <section aria-labelledby="method-title" className="wrap section-gap pt-0 grid gap-10 sm:pt-0 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <h2 id="method-title" className="t-h2 self-start lg:sticky lg:top-28">How the agents are run.</h2>
        <div className="grid gap-9">
          {method.map((m) => (
            <p key={m.title} className="t-serif-body"><strong>{m.title}.</strong> {m.text}</p>
          ))}
        </div>
      </section>
    </InView>
  );
}

function Contact() {
  return (
    <section aria-labelledby="contact-title" className="border-t border-hairline">
      <div className="wrap section-gap grid gap-8">
        <h2 id="contact-title" className="t-display max-w-[14ch]">Have something to build?</h2>
        <p className="t-lead max-w-[44ch]">Tell me what your business runs on and what you want done. I will tell you what the agents can take on.</p>
        <div className="flex flex-wrap items-center gap-3">
          <Button render={<a href={`mailto:${identity.email}`} />} size="xl">Email me</Button>
          <Button render={<a href={identity.services.href} />} variant="outline" size="xl">{identity.services.label}</Button>
        </div>
      </div>
    </section>
  );
}

export function Home() {
  return (
    <>
      <Hero />
      <PlatformBand />
      <Deliver />
      <Work />
      <Manual />
      <Method />
      <Contact />
    </>
  );
}
