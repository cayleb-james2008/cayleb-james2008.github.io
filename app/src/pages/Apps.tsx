import { useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { toast } from "sonner";
import { ConfirmMorph } from "@/components/arc/confirm-morph";
import { Tabs, TabsList, TabsPanel, TabsTab } from "@/components/ui/tabs";
import { liveDemos } from "@/content";
import { reveal } from "@/motion";

// A live frame runs its app at a 1280 x 800 desktop canvas on >= 1100 px windows, scaled down only by the minimum needed under 1328 px.
// Below 1100 px the frame takes the column width directly so each app renders its responsive phone/tablet layout.
const NATIVE_W = 1280;
function DemoFrame({ title, src }: { title: string; src: string }) {
  const box = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const el = box.current;
    if (!el) return;
    const fit = () => el.style.setProperty("--fit", String(Math.min(1, el.clientWidth / NATIVE_W)));
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return (
    <div
      ref={box}
      style={{ "--frame-w": "max(100%, min(1280px, calc(100vw - 3rem)))" } as CSSProperties}
      className="relative h-[680px] w-full overflow-hidden rounded-[14px] border border-hairline bg-surface min-[1100px]:aspect-[16/10] min-[1100px]:h-auto"
    >
      <iframe title={title} src={src} data-lenis-prevent className="size-full border-0 min-[1100px]:h-[800px] min-[1100px]:w-[1280px] min-[1100px]:origin-top-left min-[1100px]:[transform:scale(var(--fit))]" />
    </div>
  );
}

export function Apps() {
  const initial = new URLSearchParams(location.search).get("app");
  const [tab, setTab] = useState(liveDemos.some((d) => d.key === initial) ? (initial as string) : liveDemos[0].key);
  const [runs, setRuns] = useState<Record<string, number>>({});
  const resetDemo = async (key: string, prefix?: string) => {
    try {
      if (prefix) {
        for (const k of Object.keys(localStorage)) {
          if (k !== "theme" && k !== "palette" && k.toLowerCase().includes(prefix)) localStorage.removeItem(k);
        }
        if (typeof indexedDB !== "undefined" && typeof indexedDB.databases === "function") {
          const dbs = await indexedDB.databases();
          for (const db of dbs) if (db.name && db.name.toLowerCase().includes(prefix)) indexedDB.deleteDatabase(db.name);
        }
      }
    } catch { /* storage blocked: remounting the frame still resets in-memory state */ }
    setRuns((prev) => ({ ...prev, [key]: (prev[key] ?? 0) + 1 }));
    toast(`The ${key} workspace is back at its starting state.`);
  };
  const a = "inline-flex min-h-11 items-center gap-1.5 text-[16px] text-ink-2 outline-none hover:text-ink focus-visible:ring-2 focus-visible:ring-blue sm:min-h-9";
  return (
    <>
      <section aria-labelledby="apps-title" className="wrap pb-10 pt-[clamp(40px,6vw,96px)]">
        <h1 id="apps-title" className="t-display max-w-[14ch]">Try the apps.</h1>
        <p className="t-lead mt-6 max-w-[52ch]">Fleet, Ergon and Open-Ro run right here in your browser. Click around.</p>
      </section>
      <section aria-label="Apps in your browser" className="wrap pb-24">
        <Tabs value={tab} onValueChange={(v) => setTab(String(v))}>
          <TabsList aria-label="Apps" className="max-w-full flex-wrap">
            {liveDemos.map((d) => (
              <TabsTab key={d.key} value={d.key} className="whitespace-nowrap px-4 text-[15px] max-sm:min-h-11">{d.title}</TabsTab>
            ))}
          </TabsList>
          {liveDemos.map((d) => (
            <TabsPanel key={d.key} value={d.key} className="pt-5 focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2">
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={reveal} className="grid gap-5">
                <p className="max-w-[60ch] text-[18px] leading-[1.5] text-ink-2">{d.blurb}</p>
                <DemoFrame key={runs[d.key] ?? 0} title={d.title} src={d.url} />
                <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
                  <a className={a} href={d.url} target="_blank" rel="noreferrer noopener">Open full screen <ArrowUpRight className="size-4" aria-hidden /></a>
                  <a className={a} href={d.page}>Project page <ArrowUpRight className="size-4" aria-hidden /></a>
                  <a className={a} href={d.repo} target="_blank" rel="noreferrer noopener">GitHub <ArrowUpRight className="size-4" aria-hidden /></a>
                  <ConfirmMorph label="Reset workspace" prompt="Reset this workspace?" confirmLabel="Reset" cancelLabel="Cancel" pendingLabel="Resetting" doneLabel="Workspace reset" onConfirm={() => resetDemo(d.key, d.storagePrefix)} className="max-sm:min-h-11" />
                </div>
              </motion.div>
            </TabsPanel>
          ))}
        </Tabs>
      </section>
    </>
  );
}
