import { cacheLife, cacheTag } from "next/cache";
import { cookies } from "next/headers";
import { createClient as createSessionClient } from "@/utils/supabase/server";
import { createClient } from "@/utils/supabase/static";
import type { Folder, LinkItem } from "./types";

// 링크는 Supabase의 links 테이블에 보관한다.
// 캐시는 사용자마다 따로 두고, 그 사용자의 링크가 바뀌면 이 태그로 만료시킨다.
export function linksTag(userId: string): string {
  return `links-${userId}`;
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

// 사용자의 링크를 최근에 저장한 것부터 가져온다.
// userId가 캐시 키에 들어가므로, 다른 계정으로 로그인하면 그 계정의 목록을 처음부터 새로 불러온다.
export async function getLinks(userId: string): Promise<LinkItem[]> {
  "use cache";
  cacheLife("max");
  cacheTag(linksTag(userId));

  const { data, error } = await createClient()
    .from("links")
    .select(LINK_COLUMNS)
    .eq("user_id", userId)
    .order("id", { ascending: false });
  if (error) throw new Error(`링크 목록을 불러오지 못했습니다. ${error.message}`);
  return (data as LinkRow[]).map(toLinkItem);
}

export async function addLink(link: Omit<LinkItem, "id">): Promise<LinkItem> {
  // user_id는 테이블 기본값(auth.uid())으로 채워지므로, 로그인한 사용자의 세션으로 요청한다.
  const supabase = createSessionClient(await cookies());
  const { data, error } = await supabase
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
  userId: string,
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
    .eq("user_id", userId)
    .select("id");
  if (error) throw new Error(`링크를 수정하지 못했습니다. ${error.message}`);
  // 바뀐 행이 없으면 이미 삭제되었거나 다른 사용자의 링크다.
  return data.length > 0;
}

export async function removeLink(userId: string, id: string): Promise<void> {
  // 테이블의 id는 숫자라서, 숫자가 아닌 값은 지울 것이 없다.
  if (!/^\d+$/.test(id)) return;

  // 이미 없거나 다른 사용자의 링크면 지워지는 행이 없을 뿐 오류는 아니다.
  const { error } = await createClient()
    .from("links")
    .delete()
    .eq("id", id)
    .eq("user_id", userId);
  if (error) throw new Error(`링크를 삭제하지 못했습니다. ${error.message}`);
}

// 현재 존재하는 폴더 어디에도 속하지 않는 링크 (폴더 미지정 또는 폴더가 삭제된 경우)
export function getUnassignedLinks(
  links: LinkItem[],
  folders: Folder[],
): LinkItem[] {
  const folderIds = new Set(folders.map((f) => f.id));
  return links.filter((link) => !folderIds.has(link.folderId));
}
