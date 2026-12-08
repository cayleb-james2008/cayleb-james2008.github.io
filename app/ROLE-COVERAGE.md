# ROLE-COVERAGE: one row per library. Parts are the ones the screens import and render.

Beyond the eight house libraries the site uses four sourced parts, each in a leaf file under `src/components/` (see `PROVENANCE.md` for sources and licences): Magic UI Marquee and Border Beam, React Bits Split Text (GSAP), and Lenis smooth scroll. The sticky project showcase follows the Aceternity "sticky scroll reveal" pattern and is built on `IntersectionObserver`.

| Library | Need of this product | Part used and its file | If "no need here": why |
|---|---|---|---|
| Motion Primitives | Each section reveals once as the reader arrives, on the house enter timing | In View (src/components/ui/in-view.tsx) in src/pages/Home.tsx, src/pages/Work.tsx and src/pages/Resume.tsx, spec `mp-in-view` | (not used as "no need") |
| COSS UI | The page's actions are real buttons with a Kbd hint, Appearance is a segmented control, the project picker on the scrubber and the three browser apps switch by tabs | Button (src/components/ui/button.tsx) in src/chrome/SiteHeader.tsx, src/pages/Home.tsx, src/pages/Resume.tsx and src/sections/ReleaseScrubber.tsx; Kbd (src/components/ui/kbd.tsx) in src/chrome/SiteHeader.tsx; Segmented Control (src/components/ui/segmented-control.tsx) in src/chrome/Appearance.tsx; Tabs (src/components/ui/tabs.tsx) in src/pages/Apps.tsx and src/sections/ReleaseScrubber.tsx | (not used as "no need") |
| Cult UI | The page has no block that folds open or a texture-button moment: the résumé is read top to bottom and its one primary action is a plain accent button | no need here | The page is read straight through, so a spring-open block or a textured key would add motion with no cause. |
| Kibo UI | Nothing on the page is a status, a board, a calendar or a stack of avatars | no need here | The products show their own real status in the captures, so a pill beside each name would repeat it. |
| Tremor | The page shows no numbers of its own: the proof is the real captures, and an invented chart would break the no fake values rule | no need here | Every figure on the page would have to be made up to fill a chart, and the site keeps real values only. |
| Vaul | On a phone the pages, the PDF, the email and Appearance sit in one drawer behind the menu button, so the top bar stays one row | Drawer (package vaul) in src/chrome/SiteHeader.tsx | (not used as "no need") |
| Sonner | Copying the email or resetting a browser app gives a notice that says what happened | toast and Toaster (package sonner) in src/chrome/SiteHeader.tsx, src/chrome/CommandPalette.tsx, src/chrome/Layout.tsx and src/pages/Apps.tsx | (not used as "no need") |
| Motion | An app frame fades in when its tab is chosen: a cause, the reader chose it | motion element and the reveal preset (package motion/react, src/motion.ts) in src/pages/Apps.tsx | (not used as "no need") |

Count of "no need here": 3 (limit 3).
