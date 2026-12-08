import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { cacheLife, cacheTag } from "next/cache";
import type { Folder } from "./types";

// 임시 저장소: DB가 붙기 전까지 폴더 목록을 JSON 파일에 보관한다.
const FILE = path.join(process.cwd(), "data", "folders.json");

export const FOLDERS_TAG = "folders";

async function readFolders(): Promise<Folder[]> {
  return JSON.parse(await readFile(FILE, "utf-8"));
}

export async function getFolders(): Promise<Folder[]> {
  "use cache";
  cacheLife("max");
  cacheTag(FOLDERS_TAG);
  return readFolders();
}

export type RenameFolderResult =
  | { ok: true }
  | { ok: false; reason: "duplicate" | "not-found" };

export async function renameFolder(
  id: string,
  name: string,
): Promise<RenameFolderResult> {
  const folders = await readFolders();
  if (!folders.some((f) => f.id === id)) {
    return { ok: false, reason: "not-found" };
  }
  // 자기 자신을 뺀 나머지와 이름이 겹치는지 본다.
  if (folders.some((f) => f.id !== id && f.name === name)) {
    return { ok: false, reason: "duplicate" };
  }
  const next = folders.map((f) => (f.id === id ? { ...f, name } : f));
  await writeFile(FILE, JSON.stringify(next, null, 2) + "\n");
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
  // 캐시가 아닌 파일의 최신 내용을 기준으로 추가한다.
  const folders = await readFolders();
  if (folders.some((f) => f.name === name)) {
    return { ok: false, reason: "duplicate" };
  }
  const folder: Folder = { id: crypto.randomUUID().slice(0, 8), name };
  await writeFile(FILE, JSON.stringify([...folders, folder], null, 2) + "\n");
  return { ok: true, folder };
}
