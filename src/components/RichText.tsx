import { Fragment } from "react";

/**
 * Content strings can mark keywords so visitors can skim:
 *   **bold**    -> tools, numbers and names (<strong>)
 *   __phrase__  -> the one key point of a paragraph (highlighter underline)
 */
const MARK = /(\*\*[^*]+\*\*|__[^_]+__)/g;

export default function RichText({ text }: { text: string }) {
  return (
    <>
      {text.split(MARK).map((part, i) => {
        if (part.startsWith("**") && part.endsWith("**")) {
          return (
            <strong key={i} className="font-semibold text-ink">
              {part.slice(2, -2)}
            </strong>
          );
        }
        if (part.startsWith("__") && part.endsWith("__")) {
          return (
            <span key={i} className="key-phrase">
              {part.slice(2, -2)}
            </span>
          );
        }
        return <Fragment key={i}>{part}</Fragment>;
      })}
    </>
  );
}

/** The same string without marks, for metadata and other plain-text places. */
export function plainText(text: string): string {
  return text.replace(/\*\*|__/g, "");
}
