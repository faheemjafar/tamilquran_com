import { SITE_NAME, TRANSLATOR } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-line bg-soft/60">
      <div className="mx-auto max-w-5xl px-4 py-8 text-sm text-muted">
        <p>
          {SITE_NAME}: தமிழ் மொழிபெயர்ப்பு{" "}
          <span className="text-fg">{TRANSLATOR.ta}</span> ({TRANSLATOR.en}).
        </p>
      </div>
    </footer>
  );
}
