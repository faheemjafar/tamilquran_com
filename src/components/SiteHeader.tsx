import Link from "next/link";
import { SITE_NAME, SITE_NAME_EN } from "@/lib/site";
import { ThemeToggle } from "./ThemeToggle";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-bg/85 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3">
        <Link href="/" className="group flex items-center gap-3">
          <span className="grid size-9 place-items-center rounded-lg bg-accent text-accent-fg shadow-sm">
            <span className="arabic !text-xl !leading-none" aria-hidden>
              ق
            </span>
          </span>
          <span className="leading-tight">
            <span className="block text-base font-semibold tracking-wide">{SITE_NAME}</span>
            <span className="block text-[11px] uppercase tracking-[0.2em] text-muted">
              {SITE_NAME_EN}
            </span>
          </span>
        </Link>
        <nav className="flex items-center gap-1 text-sm">
          <Link
            href="/"
            className="rounded-md px-3 py-1.5 text-muted transition hover:bg-soft hover:text-fg"
          >
            அத்தியாயங்கள்
          </Link>
          <Link
            href="/about"
            className="rounded-md px-3 py-1.5 text-muted transition hover:bg-soft hover:text-fg"
          >
            பற்றி
          </Link>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
