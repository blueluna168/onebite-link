import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { cacheLife, cacheTag } from "next/cache";
import type { Folder, LinkItem } from "./types";

// 임시 저장소: DB가 붙기 전까지 링크 목록을 JSON 파일에 보관한다.
const FILE = path.join(process.cwd(), "data", "links.json");

export const LINKS_TAG = "links";

async function readLinks(): Promise<LinkItem[]> {
  return JSON.parse(await readFile(FILE, "utf-8"));
}

export async function getLinks(): Promise<LinkItem[]> {
  "use cache";
  cacheLife("max");
  cacheTag(LINKS_TAG);
  return readLinks();
}

export async function addLink(data: Omit<LinkItem, "id">): Promise<LinkItem> {
  // 캐시가 아닌 파일의 최신 내용을 기준으로 추가한다.
  const links = await readLinks();
  const link: LinkItem = { id: crypto.randomUUID().slice(0, 8), ...data };
  // 최근에 저장한 링크가 맨 앞에 오게 한다.
  await writeFile(FILE, JSON.stringify([link, ...links], null, 2) + "\n");
  return link;
}

export async function editLink(
  id: string,
  changes: Pick<LinkItem, "folderId" | "title" | "description">,
): Promise<boolean> {
  const links = await readLinks();
  if (!links.some((l) => l.id === id)) return false;
  const next = links.map((l) => (l.id === id ? { ...l, ...changes } : l));
  await writeFile(FILE, JSON.stringify(next, null, 2) + "\n");
  return true;
}

export async function removeLink(id: string): Promise<void> {
  const links = await readLinks();
  const rest = links.filter((l) => l.id !== id);
  // 이미 없는 링크면 쓸 것이 없다.
  if (rest.length === links.length) return;
  await writeFile(FILE, JSON.stringify(rest, null, 2) + "\n");
}

// 현재 존재하는 폴더 어디에도 속하지 않는 링크 (폴더 미지정 또는 폴더가 삭제된 경우)
export function getUnassignedLinks(
  links: LinkItem[],
  folders: Folder[],
): LinkItem[] {
  const folderIds = new Set(folders.map((f) => f.id));
  return links.filter((link) => !folderIds.has(link.folderId));
}
