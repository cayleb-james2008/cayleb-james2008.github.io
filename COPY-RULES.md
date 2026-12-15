# Copy rules (owner-approved, frozen)

These rules apply to every agent and sync job (portfolio sync, release sync, swarm) that edits this site.

1. **The page is a name, one sentence, three projects, and contact.** Nothing else. No About section, Q&A, project pages, paragraphs, feature lists, taglines for other projects, test counts, commit counts, contribution counts or version numbers.
2. **Don't rewrite prose.** `src/content.mjs` holds the copy. The name, tagline, experience, education and demo labels are frozen by a hash in `scripts/copy-guard.mjs`. Only Cayleb changes them.
3. **What you may update:** links.
4. **Cayleb decides which projects are on the page** (2026-12-15: Ergon, Fleet and OpenRow). Ergon and Fleet are shown as live demo plates, and OpenRow is a small card with a link to its repository. Anything else needs his approval and a current public demo. The Fleet demo lives in `fleet-demo/` and is checked by the guard.
5. **Never on the site:** finance or trading work, and the projects Cayleb removed (the patterns are in `scripts/copy-guard.mjs`).
6. `index.html`, `resume.html`, the PDF and `assets/og/card.png` are generated: `node scripts/build.mjs`, then `node scripts/make-assets.mjs` for the PDF and card.

The `copy-guard` GitHub Action runs `scripts/copy-guard.mjs` on every push and pull request. Don't edit the guard or its hash to get past it. Ask Cayleb.
