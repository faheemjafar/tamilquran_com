export function TamilText({ text }: { text: string }) {
  return text.split(/(\([^()]*\))/).map((part, i) =>
    part.startsWith("(") ? (
      <span key={i} className="gloss">
        {part}
      </span>
    ) : (
      part
    ),
  );
}
