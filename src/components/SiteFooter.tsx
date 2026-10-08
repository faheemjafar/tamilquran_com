import Link from "next/link";
import { SITE_NAME, TRANSLATOR } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-line bg-soft/60">
      <div className="mx-auto flex max-w-5xl flex-col gap-3 px-4 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          {SITE_NAME}: தமிழ் மொழிபெயர்ப்பு{" "}
          <span className="text-fg">{TRANSLATOR.ta}</span> ({TRANSLATOR.en}).
        </p>
        <p className="flex flex-wrap gap-x-4 gap-y-1">
          <Link href="/about" className="hover:text-fg">
            இந்த மொழிபெயர்ப்பு பற்றி
          </Link>
          <a href="https://tanzil.net" target="_blank" rel="noreferrer" className="hover:text-fg">
            அரபு மூலம்: Tanzil
          </a>
        </p>
      </div>
    </footer>
  );
}
