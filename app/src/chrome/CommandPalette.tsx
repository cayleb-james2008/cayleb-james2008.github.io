import { useEffect } from "react";
import { ArrowUpRight, Copy, FileDown, FileText, FolderKanban, Moon, Play, Sun } from "lucide-react";
import { toast } from "sonner";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { useTheme } from "@/chrome/theme";
import { identity, liveDemos, NAV, PDF, projects } from "@/content";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function CommandPalette({ open, onOpenChange }: Props) {
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        onOpenChange(!open);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onOpenChange]);

  const go = (href: string) => { onOpenChange(false); window.location.assign(href); };

  const copyEmail = async () => {
    onOpenChange(false);
    try {
      await navigator.clipboard.writeText(identity.email);
      toast.success(`Copied ${identity.email} to the clipboard.`, { id: "copy-email" });
    } catch {
      toast(`Could not reach the clipboard. The address is ${identity.email}.`, { id: "copy-email" });
    }
  };
  const row = "[&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:py-2 [&_[cmdk-group-heading]]:text-[13px] [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-ink-2";

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="overflow-hidden border-hairline bg-surface p-0 text-ink shadow-lift sm:max-w-[560px] sm:rounded-[16px]">
        <DialogTitle className="sr-only">Quick jump</DialogTitle>
        <DialogDescription className="sr-only">Jump to a page, a project, an app, or an action.</DialogDescription>
        <Command className={`bg-surface text-ink ${row} [&_[cmdk-group]]:px-2 [&_[cmdk-input-wrapper]]:border-hairline [&_[cmdk-input-wrapper]_svg]:size-4 [&_[cmdk-input-wrapper]_svg]:text-ink-2 [&_[cmdk-input]]:h-12 [&_[cmdk-input]]:text-[15px] [&_[cmdk-input]]:text-ink [&_[cmdk-item]]:cursor-pointer [&_[cmdk-item]]:rounded-[9px] [&_[cmdk-item]]:px-3 [&_[cmdk-item]]:py-2.5 [&_[cmdk-item]]:text-[15px] [&_[cmdk-item]]:text-ink [&_[cmdk-item][data-selected='true']]:bg-board`}>
          <CommandInput placeholder="Jump to a page, project, app, or action" />
          <CommandList className="max-h-[360px] pb-2" data-lenis-prevent>
            <CommandEmpty className="py-8 text-center text-[15px] text-ink-2">No matching page or action.</CommandEmpty>

            <CommandGroup heading="Pages">
              {[{ label: "Home", href: "/" }, ...NAV].map((n) => (
                <CommandItem key={n.href} value={`page ${n.label}`} onSelect={() => go(n.href)}>
                  <FileText className="size-4 text-ink-2" strokeWidth={1.5} aria-hidden />
                  <span>{n.label}</span>
                </CommandItem>
              ))}
            </CommandGroup>

            <CommandSeparator className="my-1 bg-hairline" />

            <CommandGroup heading="Projects">
              {projects.map((p) => (
                <CommandItem key={p.key} value={`project ${p.name}`} onSelect={() => go(p.page)}>
                  <FolderKanban className="size-4 text-ink-2" strokeWidth={1.5} aria-hidden />
                  <span>{p.name}</span>
                </CommandItem>
              ))}
            </CommandGroup>

            <CommandSeparator className="my-1 bg-hairline" />

            <CommandGroup heading="Apps in your browser">
              {liveDemos.map((d) => (
                <CommandItem key={d.key} value={`app ${d.key} ${d.title}`} onSelect={() => go(`/apps/?app=${d.key}`)}>
                  <Play className="size-4 text-blue-ink" strokeWidth={1.6} aria-hidden />
                  <span>{d.title}</span>
                </CommandItem>
              ))}
            </CommandGroup>

            <CommandSeparator className="my-1 bg-hairline" />

            <CommandGroup heading="Actions">
              <CommandItem value="download resume pdf" onSelect={() => { onOpenChange(false); const a = document.createElement("a"); a.href = PDF.href; a.download = PDF.name; a.click(); }}>
                <FileDown className="size-4 text-ink-2" strokeWidth={1.5} aria-hidden />
                <span>Download résumé PDF</span>
              </CommandItem>
              <CommandItem value={`copy email ${identity.email}`} onSelect={copyEmail}>
                <Copy className="size-4 text-ink-2" strokeWidth={1.5} aria-hidden />
                <span>Copy email address</span>
              </CommandItem>
              <CommandItem value="services and pricing" onSelect={() => go(identity.services.href)}>
                <ArrowUpRight className="size-4 text-ink-2" strokeWidth={1.5} aria-hidden />
                <span>{identity.services.label}</span>
              </CommandItem>
              <CommandItem value={theme === "dark" ? "switch appearance light theme" : "switch appearance dark theme"} onSelect={() => { onOpenChange(false); setTheme(theme === "dark" ? "light" : "dark"); }}>
                {theme === "dark" ? <Sun className="size-4 text-ink-2" strokeWidth={1.5} aria-hidden /> : <Moon className="size-4 text-ink-2" strokeWidth={1.5} aria-hidden />}
                <span>Switch to {theme === "dark" ? "Light" : "Dark"}</span>
              </CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>
      </DialogContent>
    </Dialog>
  );
}
