import { cacheLife, cacheTag } from "next/cache";
import { cookies } from "next/headers";
import { createClient } from "@/utils/supabase/server";
import type { Folder } from "./types";

// 폴더는 Supabase의 folders 테이블에 보관한다.
// 테이블에 RLS가 걸려 있어서, 모든 요청은 로그인한 사용자의 세션으로 보낸다.
// (세션이 없으면 조회는 빈 목록, 수정·삭제는 0행으로 끝난다.)
// 캐시는 사용자마다 따로 두고, 그 사용자의 폴더가 바뀌면 이 태그로 만료시킨다.
export function foldersTag(userId: string): string {
  return `folders-${userId}`;
}

type FolderRow = { id: number; name: string };

// 테이블의 id는 숫자지만, 앱에서는 주소(/folder/[folderId])에 쓰기 좋게 문자열로 다룬다.
function toFolder(row: FolderRow): Folder {
  return { id: String(row.id), name: row.name };
}

// 사용자의 폴더를 만든 순서(id 오름차순)대로 가져온다.
// 세션 쿠키를 읽어야 해서 private 캐시를 쓴다. 결과는 서버에 남지 않고 브라우저 라우터 캐시에만 남는다.
export async function getFolders(userId: string): Promise<Folder[]> {
  "use cache: private";
  cacheLife("max");
  cacheTag(foldersTag(userId));

  const { data, error } = await createClient(await cookies())
    .from("folders")
    .select("id, name")
    .eq("user_id", userId)
    .order("id", { ascending: true });
  if (error) throw new Error(`폴더 목록을 불러오지 못했습니다. ${error.message}`);
  return (data as FolderRow[]).map(toFolder);
}

export type RenameFolderResult =
  | { ok: true }
  | { ok: false; reason: "duplicate" | "not-found" };

export async function renameFolder(
  userId: string,
  id: string,
  name: string,
): Promise<RenameFolderResult> {
  // 테이블의 id는 숫자라서, 숫자가 아닌 값은 조회하기 전에 걸러낸다.
  if (!/^\d+$/.test(id)) return { ok: false, reason: "not-found" };

  const supabase = createClient(await cookies());

  // 같은 사용자의 폴더 중 자기 자신을 뺀 나머지와 이름이 겹치는지 본다.
  const { data: existing, error: selectError } = await supabase
    .from("folders")
    .select("id")
    .eq("user_id", userId)
    .eq("name", name)
    .neq("id", id)
    .limit(1);
  if (selectError) {
    throw new Error(`폴더 이름을 수정하지 못했습니다. ${selectError.message}`);
  }
  if (existing.length > 0) return { ok: false, reason: "duplicate" };

  const { data, error } = await supabase
    .from("folders")
    .update({ name })
    .eq("id", id)
    .eq("user_id", userId)
    .select("id");
  if (error) {
    throw new Error(`폴더 이름을 수정하지 못했습니다. ${error.message}`);
  }
  // 바뀐 행이 없으면 이미 삭제되었거나 다른 사용자의 폴더다.
  if (data.length === 0) return { ok: false, reason: "not-found" };
  return { ok: true };
}

export async function removeFolder(userId: string, id: string): Promise<void> {
  // 테이블의 id는 숫자라서, 숫자가 아닌 값은 지울 것이 없다.
  if (!/^\d+$/.test(id)) return;

  // 이미 없거나 다른 사용자의 폴더면 지워지는 행이 없을 뿐 오류는 아니다.
  // 이 폴더에 속한 링크는 외래 키(on delete set null)에 따라 folder_id가 비워진다.
  const { error } = await createClient(await cookies())
    .from("folders")
    .delete()
    .eq("id", id)
    .eq("user_id", userId);
  if (error) throw new Error(`폴더를 삭제하지 못했습니다. ${error.message}`);
}

export type AddFolderResult =
  | { ok: true; folder: Folder }
  | { ok: false; reason: "duplicate" };

export async function addFolder(
  userId: string,
  name: string,
): Promise<AddFolderResult> {
  // user_id는 테이블 기본값(auth.uid())으로 채워진다.
  const supabase = createClient(await cookies());

  // 캐시가 아닌 테이블의 최신 내용을 기준으로, 같은 사용자의 폴더와 이름이 겹치는지 본다.
  const { data: existing, error: selectError } = await supabase
    .from("folders")
    .select("id")
    .eq("user_id", userId)
    .eq("name", name)
    .limit(1);
  if (selectError) {
    throw new Error(`폴더를 추가하지 못했습니다. ${selectError.message}`);
  }
  if (existing.length > 0) return { ok: false, reason: "duplicate" };

  const { data, error } = await supabase
    .from("folders")
    .insert({ name })
    .select("id, name")
    .single();
  if (error) throw new Error(`폴더를 추가하지 못했습니다. ${error.message}`);
  return { ok: true, folder: toFolder(data as FolderRow) };
}
