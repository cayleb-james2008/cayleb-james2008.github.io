'use client';
import { useEffect } from "react";
import Lenis from "lenis";

/** Lenis smooth scroll (darkroomengineering/lenis). A leaf: it owns the page scroll, cleans up on unmount, and does nothing under reduced motion. */
export function LenisScroll() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({
      autoRaf: true,
      anchors: true,
      // Dialogs, drawers and the command list scroll on their own.
      prevent: (node) => Boolean(node.closest("[role='dialog'], [data-vaul-drawer], [cmdk-list], iframe")),
    });
    return () => lenis.destroy();
  }, []);
  return null;
}
