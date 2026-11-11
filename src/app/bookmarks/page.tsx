import type { Metadata } from "next";
import { BookmarkList } from "@/components/BookmarkList";

export const metadata: Metadata = {
  title: "சேமித்த வசனங்கள்",
  robots: { index: false, follow: true },
};

export default function BookmarksPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-6 sm:py-8">
      <h1 className="text-xl font-semibold">சேமித்த வசனங்கள்</h1>
      <p className="mt-1 text-sm text-muted">இவை உங்கள் உலாவியில் மட்டுமே சேமிக்கப்படுகின்றன.</p>
      <BookmarkList />
    </div>
  );
}
