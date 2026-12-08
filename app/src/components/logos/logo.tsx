import { LOGOS, type LogoName } from "@/content";
import { cn } from "@/lib/utils";

/** A real platform or tool logo from /assets/logos (SVG, transparent background). Logos drawn in black flip on a dark page. */
export function Logo({ name, height = 28, className }: { name: LogoName; height?: number; className?: string }) {
  const l = LOGOS[name];
  const w = Math.round((l.w / l.h) * height);
  return (
    <img
      src={`/assets/logos/${name}.svg`}
      alt={l.label}
      title={l.label}
      width={w}
      height={height}
      loading="lazy"
      decoding="async"
      draggable={false}
      className={cn("block shrink-0 select-none", l.invert && "dark:invert", className)}
      style={{ height, width: w }}
    />
  );
}
