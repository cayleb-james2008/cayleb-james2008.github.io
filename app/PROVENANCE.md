# Sourced parts and assets

| Part | Source | Licence | Where |
|---|---|---|---|
| Marquee | Magic UI, github.com/magicuidesign/magicui, apps/www/registry/magicui/marquee.tsx | MIT | src/components/magicui/marquee.tsx, used once for the platform logo band |
| Border Beam | Magic UI, same repository, border-beam.tsx | MIT | src/components/magicui/border-beam.tsx, used once on the hero release scrubber |
| Split Text | React Bits, github.com/DavidHDev/react-bits, src/ts-tailwind/TextAnimations/SplitText/SplitText.tsx | MIT with Commons Clause | src/components/reactbits/split-text.tsx, the hero headline reveal (GSAP, in a leaf, never beside Motion) |
| GSAP, @gsap/react | npm `gsap`, `@gsap/react` | GSAP standard licence (free) | Split Text |
| Lenis | npm `lenis` (darkroomengineering) | MIT | src/components/lenis-scroll.tsx, the page scroll; off under reduced motion |
| Logos | gilbarbara/logos via `@iconify-json/logos` (CC0), Roblox from `simple-icons` (CC0) | CC0 | assets/logos/*.svg, transparent backgrounds, listed in src/content.ts |
| Newsreader | Production Type, via `@fontsource-variable/newsreader` | SIL OFL 1.1 | fonts/Newsreader-Variable.woff2, display and heading face |
| Release frames | Resized copies (1280 px webp) of the real captures in assets/projects/captures | his own | assets/projects/frames, listed in src/releases.ts |
| Booth manual pair | The earlier before/after example from this repo's open PR "Add booth manual before/after example"; original drawings are the manufacturer's | credited on the page | assets/examples |

Aceternity UI and 21st.dev could not be reached from the build container (their registries are not on its network allow list), so the sticky project showcase follows the Aceternity sticky scroll reveal pattern and is written on `IntersectionObserver` instead of copying their source.
