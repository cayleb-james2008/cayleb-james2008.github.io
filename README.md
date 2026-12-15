# cayleb-james2008.github.io

Portfolio and résumé page for Cayleb Alvarez-James: https://cayleb-james2008.github.io/

`index.html` and `resume.html` are plain static pages generated from `src/content.mjs`. There is nothing to install. Type is self-hosted in `fonts/` (Instrument Serif and Geist, SIL OFL), and the page plus fonts stays under 100 KB. The Ergon and Fleet demos are shown in browser plates and OpenRow as a small card. The Fleet demo is a static page in `fleet-demo/` (no dependencies, no network calls). To add a project, add an entry to `demos` in `src/content.mjs` (the copy guard requires Cayleb's approval for that).

```sh
node scripts/build.mjs         # regenerate index.html and resume.html
node scripts/make-assets.mjs   # reprint the PDF and the share card (needs Chrome or Chromium)
node scripts/copy-guard.mjs    # check the copy rules in COPY-RULES.md
```

[Résumé PDF](Cayleb-Alvarez-James-Resume.pdf) · [license](LICENSE)
