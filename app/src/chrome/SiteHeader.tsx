import { Menu, Search, Settings } from "lucide-react";
import { toast } from "sonner";
import { Drawer } from "vaul";
import { CopyButton } from "@/components/arc/copy-button";
import { Button } from "@/components/ui/button";
import { Kbd } from "@/components/ui/kbd";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { AppearanceControl } from "@/chrome/Appearance";
import { identity, NAV, PDF } from "@/content";
import { cn } from "@/lib/utils";

// The top bar: one row at every width. The name sits left, the pages and the actions right; below 768 px the pages and actions move
// into one menu button, so nothing in the bar wraps or overlaps.
export function SiteHeader({ path, onOpenPalette }: { path: string; onOpenPalette: () => void }) {
  const current = (m: string) => path.startsWith(m) || (m === "/work/" && path.startsWith("/projects/"));
  const notifyCopied = () => toast.success(`Copied ${identity.email} to the clipboard.`, { id: "copy-email" });
  return (
    <header className="sticky top-0 z-30 border-b border-hairline bg-canvas/90 backdrop-blur-md">
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <a href="/" className="shrink-0 whitespace-nowrap rounded-[6px] font-display text-[1.2rem] font-medium tracking-tight text-ink outline-none hover:text-blue-ink active:text-ink-2 focus-visible:ring-2 focus-visible:ring-blue" aria-label="Cayleb Alvarez-James, home">
          {identity.name}
        </a>

        <nav aria-label="Pages" className="hidden items-center gap-1 md:flex">
          {NAV.map((n) => (
            <a
              key={n.href}
              href={n.href}
              aria-current={current(n.match) ? "page" : undefined}
              className={cn(
                "relative inline-flex h-10 items-center whitespace-nowrap rounded-[10px] px-3.5 text-[15px] font-medium text-ink-2 outline-none hover:bg-board hover:text-ink active:bg-track focus-visible:ring-2 focus-visible:ring-blue",
                "aria-[current=page]:text-ink aria-[current=page]:after:absolute aria-[current=page]:after:inset-x-3.5 aria-[current=page]:after:-bottom-[13px] aria-[current=page]:after:h-0.5 aria-[current=page]:after:bg-blue",
              )}
            >
              {n.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <Button variant="outline" onClick={onOpenPalette} aria-label="Quick jump (Ctrl+K)" className="h-10 gap-2 px-3 text-sm text-ink-2 hover:text-ink">
            <Search className="size-4" strokeWidth={1.6} aria-hidden />
            <Kbd className="bg-track px-1.5 font-mono text-xs text-ink-2">⌘K</Kbd>
          </Button>
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" size="icon-sm" className="size-10" aria-label="Appearance">
                <Settings className="size-4" strokeWidth={1.5} aria-hidden />
              </Button>
            </PopoverTrigger>
            <PopoverContent align="end" sideOffset={8} className="w-[21rem] max-w-[calc(100vw-24px)] rounded-[14px] border-hairline bg-surface p-4 text-ink shadow-lift">
              <p className="mb-3 text-[15px] font-medium text-ink">Appearance</p>
              <AppearanceControl />
            </PopoverContent>
          </Popover>
          <Button render={<a href={PDF.href} download={PDF.name} />} className="h-10 px-4 text-[15px]">
            Résumé PDF
          </Button>
        </div>

        <Drawer.Root>
          <Drawer.Trigger asChild>
            <Button variant="outline" size="icon-xl" className="md:hidden" aria-label="Menu">
              <Menu className="size-5" strokeWidth={1.6} aria-hidden />
            </Button>
          </Drawer.Trigger>
          <Drawer.Portal>
            <Drawer.Overlay className="z-40 bg-ink/30" style={{ position: "fixed", inset: 0 }} />
            <Drawer.Content className="z-50 inset-x-0 bottom-0 max-h-[92dvh] overflow-y-auto rounded-t-[22px] bg-surface p-5 pb-8 text-ink" style={{ position: "fixed" }} data-lenis-prevent>
              <Drawer.Title className="sr-only">Menu</Drawer.Title>
              <Drawer.Description className="sr-only">Pages, résumé download, contact and appearance.</Drawer.Description>
              <nav aria-label="Pages" className="grid">
                {[{ label: "Home", href: "/", match: "/__home" }, ...NAV].map((n) => (
                  <a key={n.href} href={n.href} aria-current={(n.href === "/" ? path === "/" : current(n.match)) ? "page" : undefined} className="flex min-h-14 items-center border-b border-hairline font-display text-[1.7rem] text-ink outline-none focus-visible:ring-2 focus-visible:ring-blue aria-[current=page]:text-blue-ink">
                    {n.label}
                  </a>
                ))}
              </nav>
              <div className="mt-5 flex items-center gap-2">
                <a className="min-h-11 flex-1 truncate py-2.5 text-[15px] text-ink-2 underline decoration-hairline underline-offset-4" href={`mailto:${identity.email}`}>{identity.email}</a>
                <CopyButton iconOnly variant="outline" value={identity.email} label={`Copy email address ${identity.email}`} onCopied={notifyCopied} />
              </div>
              <div className="mt-4 grid gap-3">
                <Button render={<a href={PDF.href} download={PDF.name} />} size="xl" className="w-full">Résumé PDF</Button>
                <AppearanceControl />
              </div>
            </Drawer.Content>
          </Drawer.Portal>
        </Drawer.Root>
      </div>
    </header>
  );
}
