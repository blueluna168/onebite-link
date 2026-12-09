import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { cacheLife, cacheTag } from "next/cache";
import { createClient } from "@/utils/supabase/static";
import type { Folder } from "./types";

// 폴더 조회·추가·이름 수정은 Supabase의 folders 테이블을 쓴다.
// 삭제는 아직 옮기지 않아서 아래 JSON 파일을 그대로 본다.
const FILE = path.join(process.cwd(), "data", "folders.json");

export const FOLDERS_TAG = "folders";

async function readFolders(): Promise<Folder[]> {
  return JSON.parse(await readFile(FILE, "utf-8"));
}

type FolderRow = { id: number; name: string };

// 테이블의 id는 숫자지만, 앱에서는 주소(/folder/[folderId])에 쓰기 좋게 문자열로 다룬다.
function toFolder(row: FolderRow): Folder {
  return { id: String(row.id), name: row.name };
}

// folders 테이블의 폴더를 만든 순서(id 오름차순)대로 가져온다.
export async function getFolders(): Promise<Folder[]> {
  "use cache";
  cacheLife("max");
  cacheTag(FOLDERS_TAG);

  const { data, error } = await createClient()
    .from("folders")
    .select("id, name")
    .order("id", { ascending: true });
  if (error) throw new Error(`폴더 목록을 불러오지 못했습니다. ${error.message}`);
  return (data as FolderRow[]).map(toFolder);
}

export type RenameFolderResult =
  | { ok: true }
  | { ok: false; reason: "duplicate" | "not-found" };

export async function renameFolder(
  id: string,
  name: string,
): Promise<RenameFolderResult> {
  // 테이블의 id는 숫자라서, 숫자가 아닌 값은 조회하기 전에 걸러낸다.
  if (!/^\d+$/.test(id)) return { ok: false, reason: "not-found" };

  const supabase = createClient();

  // 자기 자신을 뺀 나머지와 이름이 겹치는지 본다.
  const { data: existing, error: selectError } = await supabase
    .from("folders")
    .select("id")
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
    .select("id");
  if (error) {
    throw new Error(`폴더 이름을 수정하지 못했습니다. ${error.message}`);
  }
  // 바뀐 행이 없으면 이미 삭제된 폴더다.
  if (data.length === 0) return { ok: false, reason: "not-found" };
  return { ok: true };
}

export async function removeFolder(id: string): Promise<void> {
  const folders = await readFolders();
  const rest = folders.filter((f) => f.id !== id);
  // 이미 없는 폴더면 쓸 것이 없다.
  if (rest.length === folders.length) return;
  await writeFile(FILE, JSON.stringify(rest, null, 2) + "\n");
}

export type AddFolderResult =
  | { ok: true; folder: Folder }
  | { ok: false; reason: "duplicate" };

export async function addFolder(name: string): Promise<AddFolderResult> {
  const supabase = createClient();

  // 캐시가 아닌 테이블의 최신 내용을 기준으로 이름이 겹치는지 본다.
  const { data: existing, error: selectError } = await supabase
    .from("folders")
    .select("id")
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
