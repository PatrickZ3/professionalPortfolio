type Props = { letter: string; color: string; size?: number; className?: string };

/** Coloured square with a white letter, used for projects in the sidebar and lists. */
export default function LetterSquare({ letter, color, size = 20, className = "" }: Props) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex shrink-0 items-center justify-center font-semibold text-white ${className}`}
      style={{
        backgroundColor: color,
        width: size,
        height: size,
        borderRadius: Math.round(size * 0.28),
        fontSize: Math.round(size * 0.55),
        lineHeight: 1,
      }}
    >
      {letter}
    </span>
  );
}
