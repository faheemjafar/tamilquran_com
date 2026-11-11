import Link from "next/link";
import { SITE_NAME, SITE_NAME_EN } from "@/lib/site";
import { ThemeToggle } from "./ThemeToggle";

const ICON_LINK = "grid size-9 place-items-center rounded-md text-muted transition hover:bg-soft hover:text-fg";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-bg/85 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-3 px-4">
        <Link href="/" className="group flex min-w-0 items-center gap-2.5 sm:gap-3">
          <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-accent text-accent-fg shadow-sm">
            <span className="arabic !text-xl !leading-none" aria-hidden>
              ق
            </span>
          </span>
          <span className="min-w-0 leading-tight">
            <span className="block whitespace-nowrap text-base font-semibold tracking-wide">{SITE_NAME}</span>
            <span className="hidden text-[11px] uppercase tracking-[0.2em] text-muted sm:block">
              {SITE_NAME_EN}
            </span>
          </span>
        </Link>
        <nav className="flex shrink-0 items-center gap-0.5 text-sm sm:gap-1">
          <Link
            href="/"
            className="hidden rounded-md px-3 py-1.5 text-muted transition hover:bg-soft hover:text-fg sm:block"
          >
            அத்தியாயங்கள்
          </Link>
          <Link
            href="/about"
            className="hidden rounded-md px-3 py-1.5 text-muted transition hover:bg-soft hover:text-fg sm:block"
          >
            எம்மைப்பற்றி
          </Link>
          <Link href="/search" aria-label="தேடல்" title="தேடல்" className={ICON_LINK}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
              <circle cx="11" cy="11" r="7" />
              <path d="M20 20l-3.5-3.5" />
            </svg>
          </Link>
          <Link href="/bookmarks" aria-label="சேமித்த வசனங்கள்" title="சேமித்த வசனங்கள்" className={ICON_LINK}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 4h12v17l-6-4-6 4z" />
            </svg>
          </Link>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
