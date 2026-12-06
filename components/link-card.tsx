import type { LinkItem } from "@/lib/types";

type LinkCardProps = {
  link: LinkItem;
  folderName?: string;
};

function hostnameOf(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

export default function LinkCard({ link, folderName }: LinkCardProps) {
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      className="flex h-full flex-col gap-2 rounded-lg border border-zinc-200 p-4 transition-colors hover:border-zinc-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground dark:border-zinc-800 dark:hover:border-zinc-600"
    >
      <h3 className="truncate font-semibold">{link.title}</h3>
      <p className="line-clamp-2 flex-1 text-sm text-zinc-600 dark:text-zinc-400">
        {link.description}
      </p>
      <div className="flex items-center justify-between gap-2 text-xs text-zinc-500">
        <span className="truncate">{hostnameOf(link.url)}</span>
        {folderName && (
          <span className="shrink-0 rounded bg-zinc-100 px-1.5 py-0.5 dark:bg-zinc-900">
            {folderName}
          </span>
        )}
      </div>
    </a>
  );
}
