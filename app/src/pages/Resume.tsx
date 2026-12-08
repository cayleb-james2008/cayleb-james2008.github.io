import { Download } from "lucide-react";
import { Logo } from "@/components/logos/logo";
import { Button } from "@/components/ui/button";
import { InView } from "@/components/ui/in-view";
import { additional, education, experience, identity, LOGOS, PDF, skills } from "@/content";

const section = "wrap grid gap-6 border-t border-hairline py-12 md:grid-cols-[minmax(0,3fr)_minmax(0,9fr)] md:gap-10 md:py-16";

export function Resume() {
  return (
    <>
      <section aria-labelledby="resume-title" className="wrap grid gap-6 pb-12 pt-[clamp(40px,6vw,96px)]">
        <h1 id="resume-title" className="t-display">Résumé</h1>
        <p className="t-lead max-w-[56ch]" data-answers="2">{identity.name}. {identity.location}. I orchestrate AI agents to build and run everything digital for small businesses.</p>
        <div className="flex flex-wrap items-center gap-3">
          <Button render={<a href={PDF.href} download={PDF.name} />} size="xl" className="gap-2"><Download aria-hidden />Download PDF</Button>
          <a className="link-quiet inline-flex min-h-11 items-center text-[16px]" href={`mailto:${identity.email}`}>{identity.email}</a>
        </div>
      </section>

      <InView>
        <section id="experience" aria-labelledby="experience-title" className={section}>
          <h2 id="experience-title" className="t-h3">Experience</h2>
          <div className="grid gap-12">
            {experience.map((e) => (
              <div key={e.org} className="grid gap-3">
                <p className="nums text-[15px] text-ink-2">{e.date}</p>
                <h3 className="text-[1.3rem] font-medium text-ink">{e.org}</h3>
                <ul className="grid max-w-[66ch] list-disc gap-3 pl-5 text-[17px] leading-[1.55] text-ink-2 marker:text-ink-2">
                  {e.bullets.map((b) => <li key={b.slice(0, 40)}>{b}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </InView>

      <InView>
        <section id="skills" aria-labelledby="skills-title" className={section}>
          <h2 id="skills-title" className="t-h3">Skills</h2>
          <div className="grid gap-10 sm:grid-cols-2 xl:grid-cols-3">
            {skills.map((g) => (
              <div key={g.group} className="grid content-start gap-4">
                <h3 className="text-[17px] font-medium text-ink">{g.group}</h3>
                <ul className="grid gap-3">
                  {g.items.map((i) => (
                    <li key={i.name} className="flex min-h-8 items-center gap-3 text-[17px] text-ink-2">
                      {i.logo && LOGOS[i.logo].w / LOGOS[i.logo].h > 2 ? (
                        <Logo name={i.logo} height={22} />
                      ) : (
                        <>
                          <span className="grid size-8 shrink-0 place-items-center">{i.logo && <Logo name={i.logo} height={24} />}</span>
                          {i.name}
                        </>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </InView>

      <InView>
        <section id="additional" aria-labelledby="additional-title" className={section}>
          <h2 id="additional-title" className="t-h3">Additional experience</h2>
          <ul className="grid gap-5">
            {additional.map((a) => (
              <li key={a.org} className="grid gap-1 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-baseline sm:gap-6">
                <p className="text-[17px] text-ink"><span className="font-medium">{a.org}</span><span className="text-ink-2">, {a.role}</span></p>
                <p className="nums text-[15px] text-ink-2">{a.date}</p>
              </li>
            ))}
          </ul>
        </section>
      </InView>

      <InView>
        <section id="education" aria-labelledby="education-title" className={`${section} border-b`}>
          <h2 id="education-title" className="t-h3">Education</h2>
          <div className="grid max-w-[66ch] gap-2">
            <p className="text-[1.3rem] font-medium text-ink">{education.school}</p>
            <p className="nums text-[15px] text-ink-2">{education.date}</p>
            <p className="text-[17px] leading-[1.55] text-ink-2">{education.detail}</p>
          </div>
        </section>
      </InView>
    </>
  );
}
