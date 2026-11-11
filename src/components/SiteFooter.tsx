import Link from "next/link";
import { TRANSLATOR } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="mt-12 border-t border-line bg-soft/60 pb-[env(safe-area-inset-bottom)] sm:mt-16">
      <div className="mx-auto max-w-5xl px-4 py-8 text-center text-sm text-muted">
        <p>
          திருக்குர்ஆன்: தமிழ் மொழிபெயர்ப்பு{" "}
          <span className="text-fg">{TRANSLATOR.ta}</span> ({TRANSLATOR.en}).
        </p>
        <nav className="mt-3 flex flex-wrap justify-center gap-x-5 gap-y-1">
          <Link href="/about" className="hover:text-fg">எம்மைப்பற்றி</Link>
          <Link href="/search" className="hover:text-fg">தேடல்</Link>
          <Link href="/bookmarks" className="hover:text-fg">சேமித்த வசனங்கள்</Link>
        </nav>
      </div>
    </footer>
  );
}
