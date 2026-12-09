import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { cacheLife, cacheTag } from "next/cache";
import { createClient } from "@/utils/supabase/static";
import type { Folder, LinkItem } from "./types";

// 링크 조회·추가·수정은 Supabase의 links 테이블을 쓴다.
// 삭제는 아직 옮기지 않아서 아래 JSON 파일을 그대로 본다.
const FILE = path.join(process.cwd(), "data", "links.json");

export const LINKS_TAG = "links";

async function readLinks(): Promise<LinkItem[]> {
  return JSON.parse(await readFile(FILE, "utf-8"));
}

type LinkRow = {
  id: number;
  url: string;
  title: string | null;
  description: string | null;
  thumbnail_url: string | null;
  folder_id: number | null;
};

const LINK_COLUMNS = "id, url, title, description, thumbnail_url, folder_id";

// 테이블의 행을 앱에서 쓰는 모양으로 바꾼다.
// id는 폴더와 마찬가지로 문자열로 다루고, 폴더가 없는 링크는 folderId가 빈 문자열이다.
function toLinkItem(row: LinkRow): LinkItem {
  return {
    id: String(row.id),
    url: row.url,
    title: row.title ?? "",
    description: row.description ?? "",
    image: row.thumbnail_url,
    folderId: row.folder_id === null ? "" : String(row.folder_id),
  };
}

// links 테이블의 링크를 최근에 저장한 것부터 가져온다.
export async function getLinks(): Promise<LinkItem[]> {
  "use cache";
  cacheLife("max");
  cacheTag(LINKS_TAG);

  const { data, error } = await createClient()
    .from("links")
    .select(LINK_COLUMNS)
    .order("id", { ascending: false });
  if (error) throw new Error(`링크 목록을 불러오지 못했습니다. ${error.message}`);
  return (data as LinkRow[]).map(toLinkItem);
}

export async function addLink(link: Omit<LinkItem, "id">): Promise<LinkItem> {
  const { data, error } = await createClient()
    .from("links")
    .insert({
      url: link.url,
      title: link.title,
      description: link.description,
      thumbnail_url: link.image ?? null,
      folder_id: link.folderId || null,
    })
    .select(LINK_COLUMNS)
    .single();
  if (error) throw new Error(`링크를 추가하지 못했습니다. ${error.message}`);
  return toLinkItem(data as LinkRow);
}

export async function editLink(
  id: string,
  changes: Pick<LinkItem, "folderId" | "title" | "description">,
): Promise<boolean> {
  // 테이블의 id는 숫자라서, 숫자가 아닌 값은 조회하기 전에 걸러낸다.
  if (!/^\d+$/.test(id)) return false;

  const { data, error } = await createClient()
    .from("links")
    .update({
      title: changes.title,
      description: changes.description,
      // 빈 값은 미지정이라 folder_id를 비운다.
      folder_id: changes.folderId || null,
    })
    .eq("id", id)
    .select("id");
  if (error) throw new Error(`링크를 수정하지 못했습니다. ${error.message}`);
  // 바뀐 행이 없으면 이미 삭제된 링크다.
  return data.length > 0;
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
