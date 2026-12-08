import { useState, type ReactNode } from "react";
import { Toaster } from "sonner";
import { CommandPalette } from "@/chrome/CommandPalette";
import { SiteFooter } from "@/chrome/SiteFooter";
import { SiteHeader } from "@/chrome/SiteHeader";
import { useTheme } from "@/chrome/theme";
import { LenisScroll } from "@/components/lenis-scroll";
import { useMediaQuery } from "@/lib/useMediaQuery";

/** The frame every page shares: skip link, top bar, quick jump, notices, footer. */
export function Layout({ children }: { children: ReactNode }) {
  const { theme } = useTheme();
  const phone = useMediaQuery("(max-width: 639px)");
  const [paletteOpen, setPaletteOpen] = useState(false);
  return (
    <>
      <LenisScroll />
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-[9px] focus:bg-surface focus:px-3 focus:py-2 focus:text-sm focus:text-ink">
        Skip to content
      </a>
      <SiteHeader path={location.pathname} onOpenPalette={() => setPaletteOpen(true)} />
      <main id="main">{children}</main>
      <SiteFooter />
      <CommandPalette open={paletteOpen} onOpenChange={setPaletteOpen} />
      <Toaster position={phone ? "top-center" : "bottom-right"} theme={theme} />
    </>
  );
}
