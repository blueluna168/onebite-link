import type { Folder, LinkItem } from "@/lib/types";
import LinkCard from "./link-card";

type LinkGridProps = {
  links: LinkItem[];
  folders: Folder[];
};

export default function LinkGrid({ links, folders }: LinkGridProps) {
  if (links.length === 0) {
    return (
      <p className="py-16 text-center text-sm text-zinc-500">
        아직 등록된 링크가 없습니다. 오른쪽 위 &lsquo;+ 새 링크&rsquo;로
        추가해 보세요.
      </p>
    );
  }

  const folderNames = new Map(folders.map((f) => [f.id, f.name]));

  return (
    <ul className="grid grid-cols-[repeat(auto-fill,minmax(15rem,1fr))] gap-4">
      {links.map((link) => (
        <li key={link.id}>
          <LinkCard link={link} folderName={folderNames.get(link.folderId)} />
        </li>
      ))}
    </ul>
  );
}
