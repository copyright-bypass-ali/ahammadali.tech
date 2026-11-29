/** Splits text into words that light up one after another as the block scrolls past (see ScrollFX). */
export function ScrollWords({ text, className }: { text: string; className?: string }) {
  const parts = text.split(" ");
  return (
    <span data-words className={className} style={{ ["--n" as string]: parts.length }}>
      {parts.map((w, i) => (
        <span key={i} className="sw" style={{ ["--i" as string]: i }}>
          {w}{" "}
        </span>
      ))}
    </span>
  );
}
