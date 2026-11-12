import Image from "next/image";
import Link from "next/link";
import { ThemeToggle } from "./ThemeToggle";

const ICON_LINK = "grid size-9 place-items-center rounded-md text-muted transition hover:bg-soft hover:text-fg";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-bg/85 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-3 px-4">
        <Link href="/" className="group flex min-w-0 items-center gap-2.5 sm:gap-3">
          <Image src="/logo.webp" alt="" width={40} height={40} loading="eager" className="size-10 shrink-0" />
          <span className="whitespace-nowrap text-xl tracking-tight">
            <span className="font-semibold">Tamil</span>
            <span className="font-semibold text-accent">Quran</span>
            <span className="text-muted">.com</span>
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
