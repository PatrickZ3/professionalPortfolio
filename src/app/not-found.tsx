import Link from "next/link";

export default function NotFound() {
  return (
    <article className="flex flex-col items-start gap-4">
      <p className="text-[17px] text-muted">404</p>
      <h1 className="page-title text-[44px]">This tab is empty.</h1>
      <p className="text-[18px] text-ink-2">The page you were looking for doesn&apos;t exist.</p>
      <Link href="/" className="font-semibold text-link hover:underline">
        Back to About me
      </Link>
    </article>
  );
}
