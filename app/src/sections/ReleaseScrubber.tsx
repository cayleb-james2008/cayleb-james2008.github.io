import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { useTheme } from "@/chrome/theme";
import { BorderBeam } from "@/components/magicui/border-beam";
import { frameSrc, releases, versionLabel, type ProjectKey } from "@/releases";
import { projects } from "@/content";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTab } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

// The release scrubber: every frame is a real capture of the running app at that release. Drag the handle (or press the arrow keys) to
// move through the releases; Play steps through them in order. Nothing here is drawn or invented: a frame is a screenshot file.
const STEP_MS = 110;

export function ReleaseScrubber({
  project: initial,
  choices,
  eager = false,
  beam = false,
  className,
}: {
  project: ProjectKey;
  /** When given, a tab row switches between these projects. */
  choices?: ProjectKey[];
  eager?: boolean;
  beam?: boolean;
  className?: string;
}) {
  const { theme } = useTheme();
  const [project, setProject] = useState<ProjectKey>(initial);
  const list = releases[project];
  const last = list.length - 1;
  const [index, setIndex] = useState(last);
  const [playing, setPlaying] = useState(false);
  // The one-time reveal on first sight is not a press by the reader, so the button does not report itself as pressed during it.
  const [preview, setPreview] = useState(false);
  useEffect(() => { if (!playing) setPreview(false); }, [playing]);
  const touched = useRef(false);
  const frame = useRef<HTMLDivElement>(null);
  const name = useMemo(() => projects.find((p) => p.key === project)?.name ?? project, [project]);
  const alt = useMemo(() => projects.find((p) => p.key === project)?.alt ?? "", [project]);
  const id = useId();
  const reduced = typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Switching project jumps to its newest release.
  const choose = (next: ProjectKey) => {
    touched.current = true;
    setPlaying(false);
    setProject(next);
    setIndex(releases[next].length - 1);
  };

  // Warm the cache for this project once the page is idle, so a drag never waits on a file.
  useEffect(() => {
    const warm = () => releases[project].forEach((r) => { const i = new Image(); i.src = frameSrc(project, r, theme); });
    const w = window as Window & { requestIdleCallback?: (cb: () => void) => number; cancelIdleCallback?: (h: number) => void };
    if (w.requestIdleCallback) { const h = w.requestIdleCallback(warm); return () => w.cancelIdleCallback?.(h); }
    const t = setTimeout(warm, 1200);
    return () => clearTimeout(t);
  }, [project, theme]);

  // Playing steps forward and stops on the newest release.
  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => {
      setIndex((i) => {
        if (i >= last) { setPlaying(false); return last; }
        return i + 1;
      });
    }, STEP_MS);
    return () => clearInterval(t);
  }, [playing, last]);

  // The first time the frame is seen, it plays from the oldest release to the newest once (not under reduced motion, not after a touch).
  useEffect(() => {
    const el = frame.current;
    if (!el || reduced || !("IntersectionObserver" in window)) return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const io = new IntersectionObserver((entries) => {
      if (entries[0]?.isIntersecting && !touched.current) {
        io.disconnect();
        // A beat after it comes into view, so the reader sees the newest release first and a touch in that time cancels the replay.
        timer = setTimeout(() => {
          if (touched.current) return;
          touched.current = true;
          setIndex(0);
          setPreview(true);
          setPlaying(true);
        }, 2200);
      }
    }, { threshold: 0.6 });
    io.observe(el);
    return () => { io.disconnect(); clearTimeout(timer); };
  }, [reduced]);

  const onScrub = useCallback((v: number) => { touched.current = true; setPlaying(false); setIndex(v); }, []);
  const rel = list[index];
  const fill = last === 0 ? 100 : (index / last) * 100;

  return (
    <figure className={cn("relative overflow-hidden rounded-[18px] border border-hairline bg-surface shadow-lift", className)}>
      {choices && choices.length > 1 && (
        <Tabs value={project} onValueChange={(v) => choose(v as ProjectKey)} className="border-b border-hairline p-1.5">
          <TabsList aria-label="Project" className="w-full">
            {choices.map((c) => (
              <TabsTab key={c} value={c} className="h-11 flex-1 px-3 text-[15px] hover:bg-[color-mix(in_srgb,var(--ink)_7%,transparent)] active:bg-[color-mix(in_srgb,var(--ink)_12%,transparent)] sm:h-9">
                {projects.find((p) => p.key === c)?.name}
              </TabsTab>
            ))}
          </TabsList>
        </Tabs>
      )}
      <div ref={frame} className="relative aspect-[16/10] bg-board">
        <img
          src={frameSrc(project, rel, theme)}
          alt={`${alt} Release ${versionLabel(rel)}.`}
          width={1280}
          height={800}
          loading={eager ? "eager" : "lazy"}
          fetchPriority={eager ? "high" : "auto"}
          decoding="async"
          className="absolute inset-0 size-full object-cover object-top"
          draggable={false}
        />
      </div>
      {last > 0 ? (
        <figcaption className="grid gap-1 px-4 pb-3 pt-3 sm:px-5">
          <div className="flex items-center justify-between gap-3">
            <p className="nums flex items-baseline gap-2 text-[15px] text-ink" aria-live="off">
              <span className="font-medium">{name}</span>
              <span className="font-mono text-[14px] text-ink-2">{versionLabel(rel)}</span>
            </p>
            <p className="nums text-[14px] text-ink-2">Release {index + 1} of {list.length}</p>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="icon-xl"
              onClick={() => { touched.current = true; if (index >= last) setIndex(0); setPlaying((p) => !p); }}
              aria-label="Play through the releases"
              aria-pressed={playing && !preview}
              className="shrink-0 rounded-full"
            >
              {playing ? <Pause aria-hidden /> : <Play aria-hidden />}
            </Button>
            <input
              id={`${id}-scrub`}
              className="scrub"
              type="range"
              min={0}
              max={last}
              step={1}
              value={index}
              onChange={(e) => onScrub(Number(e.target.value))}
              aria-label={`${name} release`}
              aria-valuetext={`Release ${versionLabel(rel)}, ${index + 1} of ${list.length}`}
              style={{ "--fill": `${fill}%` } as React.CSSProperties}
            />
          </div>
        </figcaption>
      ) : (
        <figcaption className="px-4 pb-3 pt-3 text-[14px] text-ink-2 sm:px-5">
          <span className="nums">{name} {versionLabel(rel)}</span>
        </figcaption>
      )}
      {beam && !reduced && <BorderBeam size={180} duration={9} colorFrom="var(--blue)" colorTo="var(--blue)" borderWidth={1.5} />}
    </figure>
  );
}
