import { Monitor, Moon, Settings, Sun } from "lucide-react";
import { toast } from "sonner";
import { Drawer } from "vaul";
import { CopyButton } from "@/components/arc/copy-button";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { SegmentedControl, SegmentedControlItem } from "@/components/ui/segmented-control";
import { TextureButton } from "@/components/ui/texture-button";
import { useTheme } from "@/chrome/theme";
import { identity, PDF } from "@/content";
import { tapTarget } from "@/lib/utils";

// Region B1: the name row. Who he is, how to reach him, the PDF, and a quiet Settings popover for Appearance.
export function Masthead() {
  const { mode, setMode } = useTheme();
  // The surname keeps its hyphen on one line: the name breaks between the words, never inside "Alvarez-James".
  const [first, ...rest] = identity.name.split(" ");
  const notifyCopied = () => {
    toast.success(`Copied ${identity.email} to the clipboard.`, { id: "copy-email" });
  };
  return (
    <header className="flex flex-col gap-6 pt-10 md:flex-row md:items-start md:justify-between">
      <div className="min-w-0" data-answers="1">
        <h1 className="font-semibold text-[clamp(2.25rem,5vw,3.5rem)] leading-[1.05] tracking-tight text-ink">
          {`${first} `}<span className="whitespace-nowrap">{rest.join(" ")}</span>
        </h1>
        <p className="mt-3 max-w-[60ch] text-ui text-ink-2">{identity.role}</p>
        <ul className="mt-4 flex flex-wrap items-center gap-x-4 text-sm text-ink-2">
          <li className="flex min-h-11 items-center font-mono text-xs text-ink-2 sm:min-h-7">{identity.location}</li>
          <li className="flex min-h-7 items-center gap-1.5">
            <a className={`${tapTarget} rounded-[4px] font-mono text-xs text-ink-2 underline-offset-4 outline-none hover:text-ink hover:underline active:text-blue focus-visible:ring-2 focus-visible:ring-blue`} href={`mailto:${identity.email}`}>
              {identity.email}
            </a>
            <CopyButton
              iconOnly
              variant="outline"
              value={identity.email}
              label={`Copy email address ${identity.email}`}
              onCopied={notifyCopied}
            />
          </li>
          {identity.links.map((l) => (
            <li key={l.href} className="flex min-h-7 items-center">
              <a className={`${tapTarget} rounded-[4px] font-mono text-xs text-ink-2 underline-offset-4 outline-none hover:text-ink hover:underline active:text-blue focus-visible:ring-2 focus-visible:ring-blue`} href={l.href} target="_blank" rel="noreferrer noopener">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex shrink-0 flex-col gap-3 md:w-[20rem] md:pt-1">
        <div className="flex flex-wrap items-center gap-3">
          <TextureButton asChild variant="primary" data-answers="2" className="min-h-12 min-w-40 flex-1 md:min-h-11">
            {/* The link fills the whole slab (the part's own padding is cancelled), so the press target is the button, not the word. */}
            <a
              href={PDF.href}
              download={PDF.name}
              className="-mx-4 -my-2 flex flex-1 items-center justify-center self-stretch rounded-[10px] px-4 py-2 outline-none dark:text-black transition-[background-color,transform] duration-(--dur-press) ease-(--ease-house) hover:bg-surface/12 active:bg-black/25 motion-safe:active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2"
            >
              Download PDF
            </a>
          </TextureButton>
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" size="icon-sm" className="size-12 md:size-11" aria-label="Settings">
                <Settings className="size-4" strokeWidth={1.5} aria-hidden />
              </Button>
            </PopoverTrigger>
            <PopoverContent align="end" sideOffset={8} className="w-[19.5rem] max-w-[calc(100vw-24px)] rounded-[14px] border-hairline bg-surface p-4 text-ink shadow-lift">
              <p className="font-sans text-sm font-medium text-ink-2">Settings</p>
              <div className="mt-3 flex items-center justify-between gap-3">
                <span className="text-sm font-medium text-ink">Appearance</span>
                <SegmentedControl size="sm" role="group" aria-label="Appearance" id="themeBtn">
                  <SegmentedControlItem
                    aria-pressed={mode === "system"}
                    data-pressed={mode === "system" ? "" : undefined}
                    onClick={() => setMode("system")}
                    className="gap-1 px-2 text-xs"
                  >
                    <Monitor className="size-3.5" strokeWidth={1.5} aria-hidden />
                    System
                  </SegmentedControlItem>
                  <SegmentedControlItem
                    aria-pressed={mode === "light"}
                    data-pressed={mode === "light" ? "" : undefined}
                    onClick={() => setMode("light")}
                    className="gap-1 px-2 text-xs"
                  >
                    <Sun className="size-3.5" strokeWidth={1.5} aria-hidden />
                    Light
                  </SegmentedControlItem>
                  <SegmentedControlItem
                    aria-pressed={mode === "dark"}
                    data-pressed={mode === "dark" ? "" : undefined}
                    onClick={() => setMode("dark")}
                    className="gap-1 px-2 text-xs"
                  >
                    <Moon className="size-3.5" strokeWidth={1.5} aria-hidden />
                    Dark
                  </SegmentedControlItem>
                </SegmentedControl>
              </div>
            </PopoverContent>
          </Popover>
          <Drawer.Root autoFocus>
            <Drawer.Trigger asChild>
              <Button variant="outline" size="sm" className="h-12 text-sm sm:hidden">
                Contact
              </Button>
            </Drawer.Trigger>
            <Drawer.Portal>
              <Drawer.Overlay className="z-40 bg-ink/20" style={{ position: "fixed", inset: 0 }} />
              <Drawer.Content className="z-50 inset-x-0 bottom-0 rounded-t-[20px] bg-surface p-5 text-ink" style={{ position: "fixed" }}>
                <Drawer.Title className="text-ui font-medium">Contact</Drawer.Title>
                <Drawer.Description className="sr-only">Email address and profile links.</Drawer.Description>
                <ul className="mt-3 flex flex-col gap-3 text-sm">
                  <li className="flex items-center gap-2">
                    <a className={`${tapTarget} rounded-[4px] font-mono text-xs text-ink-2 underline-offset-4 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-blue`} href={`mailto:${identity.email}`}>
                      {identity.email}
                    </a>
                    <CopyButton
                      iconOnly
                      variant="outline"
                      value={identity.email}
                      label={`Copy email address ${identity.email}`}
                      onCopied={notifyCopied}
                    />
                  </li>
                  {identity.links.map((l) => (
                    <li key={l.href}>
                      <a className={`${tapTarget} rounded-[4px] font-mono text-xs text-ink-2 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-blue`} href={l.href} target="_blank" rel="noreferrer noopener">
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
                <Drawer.Close asChild>
                  <Button variant="outline" size="sm" className="mt-4 h-12 w-full text-sm">
                    Close
                  </Button>
                </Drawer.Close>
              </Drawer.Content>
            </Drawer.Portal>
          </Drawer.Root>
        </div>
        <span className="font-mono text-xs text-ink-2">
          {PDF.size} · {PDF.note}
        </span>
      </div>
    </header>
  );
}
