import Link from "next/link";
import { MobileNav } from "./MobileNav";
import { SiteMark } from "./SiteMark";
import { ThemeToggle } from "./ThemeToggle";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-bg/85 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-4">
        <Link href="/" className="group flex min-w-0 items-center gap-2.5 sm:gap-3">
          <SiteMark eager />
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
          <ThemeToggle />
          <MobileNav />
        </nav>
      </div>
    </header>
  );
}
