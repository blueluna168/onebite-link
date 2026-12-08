import type { Folder, LinkItem } from "./types";

// 현재 존재하는 폴더 어디에도 속하지 않는 링크 (폴더 미지정 또는 폴더가 삭제된 경우)
export function getUnassignedLinks(
  links: LinkItem[],
  folders: Folder[],
): LinkItem[] {
  const folderIds = new Set(folders.map((f) => f.id));
  return links.filter((link) => !folderIds.has(link.folderId));
}
