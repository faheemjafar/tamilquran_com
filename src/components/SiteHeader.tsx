import Link from "next/link";
import { SITE_NAME, SITE_NAME_EN } from "@/lib/site";
import { ThemeToggle } from "./ThemeToggle";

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
            className="rounded-md px-2.5 py-2 text-muted transition hover:bg-soft hover:text-fg sm:px-3 sm:py-1.5"
          >
            எம்மைப்பற்றி
          </Link>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
