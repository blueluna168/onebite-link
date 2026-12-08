import Link from "next/link";
import NewFolderButton from "./new-folder-button";

export default function Header() {
  return (
    <header className="sticky top-0 z-10 h-14 shrink-0 bg-[var(--card)] shadow-[0_1px_0_rgba(0,0,0,0.06)]">
      <div className="mx-auto flex h-full w-full max-w-[920px] items-center justify-between px-5">
        <Link
          href="/"
          className="link-hover text-[20px] font-bold leading-[1.4] tracking-tight"
        >
          한입 링크
        </Link>
        <div className="flex items-center gap-2">
          <NewFolderButton />
          <Link
            href="/new"
            className="btn-primary rounded-[12px] bg-[var(--accent)] px-4 py-2 text-[15px] font-bold leading-[1.4] text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            + 새 링크
          </Link>
        </div>
      </div>
    </header>
  );
}
