import Link from "next/link";

export default function Header() {
  return (
    <header className="sticky top-0 z-10 flex h-14 shrink-0 items-center justify-between border-b border-zinc-200 bg-background px-5 dark:border-zinc-800">
      <Link href="/" className="text-lg font-bold tracking-tight">
        한입 링크
      </Link>
      <Link
        href="/new"
        className="rounded-md bg-foreground px-3 py-1.5 text-sm font-medium text-background transition-opacity hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
      >
        + 새 링크
      </Link>
    </header>
  );
}
