import { identity, NAV, PDF } from "@/content";

export function SiteFooter() {
  const link = "inline-flex min-h-11 items-center rounded-[6px] text-[15px] text-ink-2 outline-none hover:text-ink active:text-blue-ink focus-visible:ring-2 focus-visible:ring-blue sm:min-h-8";
  return (
    <footer className="border-t border-hairline">
      <div className="wrap grid gap-8 py-12 md:grid-cols-[1fr_auto] md:items-end">
        <div className="grid gap-3">
          <p className="font-display text-[1.6rem] text-ink">{identity.name}</p>
          <p className="max-w-[44ch] text-[15px] text-ink-2">{identity.location}. I orchestrate AI agents to build and run everything digital for small businesses.</p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-1">
          {NAV.map((n) => <a key={n.href} className={link} href={n.href}>{n.label}</a>)}
          <a className={link} href={PDF.href} download={PDF.name}>Résumé PDF</a>
          <a className={link} href={identity.github.href} target="_blank" rel="noreferrer noopener">GitHub</a>
          <a className={link} href={`mailto:${identity.email}`}>Email</a>
        </nav>
      </div>
    </footer>
  );
}
