import Form from "next/form";

export function SearchBox({ defaultValue, autoFocus }: { defaultValue?: string; autoFocus?: boolean }) {
  return (
    <Form action="/search" role="search" className="flex gap-2">
      <input
        type="search"
        name="q"
        defaultValue={defaultValue}
        autoFocus={autoFocus}
        required
        minLength={1}
        maxLength={100}
        enterKeyHint="search"
        aria-label="தேடல்"
        placeholder="சொல், அத்தியாயத்தின் பெயர் அல்லது 2:255"
        className="min-w-0 flex-1 rounded-full border border-line bg-elev px-4 py-2.5 text-base outline-none transition placeholder:text-muted/70 focus:border-accent sm:py-2 sm:text-sm"
      />
      <button
        type="submit"
        className="shrink-0 rounded-full bg-accent px-4 py-2.5 text-sm font-medium text-accent-fg transition hover:opacity-90 sm:py-2"
      >
        தேடு
      </button>
    </Form>
  );
}
