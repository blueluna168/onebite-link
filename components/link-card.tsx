import { UNASSIGNED_LABEL, type LinkItem } from "@/lib/types";

type LinkCardProps = {
  link: LinkItem;
  // 없으면 '미지정' 뱃지를 보여준다.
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
      className="card card-hover flex h-full flex-col gap-2 overflow-hidden rounded-[16px] bg-[var(--card)] p-5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
    >
      {link.image && (
        // 썸네일은 아무 사이트의 이미지나 올 수 있어 next/image 대신 img를 쓴다.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={link.image}
          alt=""
          loading="lazy"
          referrerPolicy="no-referrer"
          className="-mx-5 -mt-5 mb-2 aspect-[1.91/1] w-[calc(100%+40px)] max-w-none bg-[var(--input-bg)] object-cover"
        />
      )}
      <h3 className="truncate text-[17px] font-bold leading-[1.4]">
        {link.title}
      </h3>
      <p className="line-clamp-2 flex-1 text-[14px] leading-[1.4] text-[var(--text-sub)]">
        {link.description}
      </p>
      <div className="mt-1 flex items-center justify-between gap-2">
        <span className="truncate text-[14px] leading-[1.4] text-[var(--text-sub)]">
          {hostnameOf(link.url)}
        </span>
        {folderName ? (
          <span className="shrink-0 rounded-[8px] bg-[var(--accent-soft)] px-2.5 py-1 text-[14px] leading-[1.4] text-[var(--accent)]">
            {folderName}
          </span>
        ) : (
          <span className="shrink-0 rounded-[8px] bg-[var(--hover-bg)] px-2.5 py-1 text-[14px] leading-[1.4] text-[var(--text-sub)]">
            {UNASSIGNED_LABEL}
          </span>
        )}
      </div>
    </a>
  );
}
