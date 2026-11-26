import Link from "next/link";
import { SITE_NAME, SITE_TAGLINE, TRANSLATOR } from "@/lib/site";
import { SiteMark } from "./SiteMark";

const LINKS = [
  { href: "/#suras", label: "அத்தியாயங்கள்" },
  { href: "/about", label: "எம்மைப்பற்றி" },
];

export function SiteFooter() {
  return (
    <footer className="mt-12 border-t border-line bg-soft/60 pb-[env(safe-area-inset-bottom)] sm:mt-16">
      <div className="mx-auto max-w-6xl px-4 pt-10 pb-6">
        <div className="flex flex-col items-center gap-6 text-center sm:flex-row sm:items-start sm:justify-between sm:text-left">
          <div className="max-w-sm">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <SiteMark />
            </Link>
            <p className="mt-3 text-sm text-muted">{SITE_TAGLINE}</p>
            <p className="mt-1 text-sm text-muted">
              மொழிபெயர்ப்பாளர்:{" "}
              <Link href="/about" className="font-medium text-fg underline-offset-4 hover:underline">
                {TRANSLATOR.ta}
              </Link>{" "}
              ({TRANSLATOR.en})
            </p>
          </div>
          <nav aria-label="அடிக்குறிப்பு இணைப்புகள்" className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm sm:pt-2">
            {LINKS.map((l) => (
              <Link key={l.href} href={l.href} className="text-muted transition hover:text-accent">
                {l.label}
              </Link>
            ))}
            <a href="/feed.xml" className="inline-flex items-center gap-1.5 text-muted transition hover:text-accent">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden>
                <path d="M4 11a9 9 0 0 1 9 9" />
                <path d="M4 4a16 16 0 0 1 16 16" />
                <circle cx="5" cy="19" r="1.2" fill="currentColor" />
              </svg>
              Feed
            </a>
          </nav>
        </div>
        <div className="mt-8 space-y-1 border-t border-line pt-5 text-center text-xs text-muted">
          <p>இலவசமாகப் பயன்படுத்தவும் பகிரவும் அனுமதிக்கப்படுகிறது.</p>
          <p>
            © {new Date().getFullYear()} {SITE_NAME}
          </p>
        </div>
      </div>
    </footer>
  );
}
