import { UNASSIGNED_LABEL, type Folder, type LinkItem } from "@/lib/types";
import DeleteLinkButton from "./delete-link-button";
import EditLinkButton from "./edit-link-button";

type LinkCardProps = {
  link: LinkItem;
  // 없으면 '미지정' 뱃지를 보여준다.
  folderName?: string;
  // 수정 모달의 폴더 선택지
  folders: Folder[];
};

function hostnameOf(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

export default function LinkCard({ link, folderName, folders }: LinkCardProps) {
  return (
    // link-card: 마우스를 올리면 우측 상단에 수정·삭제 버튼이 나타난다 (globals.css)
    // 버튼은 링크(a) 안에 넣을 수 없어서 카드 위에 겹쳐 놓는다.
    <div className="link-card relative h-full">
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
        {/* 썸네일이 없는 카드는 제목이 수정·삭제 버튼 밑으로 들어가지 않게 오른쪽을 비운다 */}
        <h3
          className={`truncate text-[17px] font-bold leading-[1.4] ${link.image ? "" : "pr-[88px]"}`}
        >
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
      <div className="absolute top-3 right-3 flex gap-2">
        <EditLinkButton link={link} folders={folders} />
        <DeleteLinkButton link={link} />
      </div>
    </div>
  );
}
