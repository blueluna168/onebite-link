"use server";

import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import {
  addFolder,
  FOLDERS_TAG,
  getFolders,
  removeFolder,
  renameFolder,
} from "./folders";
import { addLink, LINKS_TAG, removeLink } from "./links";
import { fetchOpenGraph, OpenGraphError, parseHttpUrl } from "./og";
import { UNASSIGNED_LABEL } from "./types";

export type LinkFormState = { error?: string };

export async function createLink(formData: FormData): Promise<LinkFormState> {
  const rawUrl = formData.get("url");
  const url = typeof rawUrl === "string" ? parseHttpUrl(rawUrl) : null;
  if (!url) {
    return { error: "http 또는 https로 시작하는 주소를 입력해 주세요." };
  }

  const folderId = formData.get("folderId");
  const folders = await getFolders();
  if (typeof folderId !== "string" || !folders.some((f) => f.id === folderId)) {
    return { error: "폴더를 선택해 주세요." };
  }

  // /api/og 와 같은 함수로 제목·설명·썸네일을 가져온다.
  let og;
  try {
    og = await fetchOpenGraph(url.href);
  } catch (error) {
    if (error instanceof OpenGraphError) {
      return { error: `링크 정보를 가져오지 못했습니다. ${error.message}` };
    }
    throw error;
  }

  await addLink({
    // 주소는 사용자가 입력한 것을 그대로 보관한다.
    url: url.href,
    title: og.title,
    description: og.description,
    image: og.image,
    folderId,
  });

  updateTag(LINKS_TAG);
  redirect(`/folder/${folderId}`);
}

export async function deleteLink(id: string): Promise<void> {
  if (typeof id !== "string" || !id) return;
  await removeLink(id);
  updateTag(LINKS_TAG);
}

export type FolderFormState = { ok: boolean; error?: string };

const MAX_NAME_LENGTH = 20;

// 폴더 이름을 다듬고 검사한다. 문제가 있으면 사용자에게 보여줄 오류 문구를 돌려준다.
function parseFolderName(
  formData: FormData,
): { name: string } | { error: string } {
  const raw = formData.get("name");
  const name = typeof raw === "string" ? raw.trim() : "";

  if (!name) return { error: "폴더 이름을 입력해 주세요." };
  // '미지정'은 폴더 없는 링크를 모아 두는 고정 항목이라 폴더 이름으로 쓸 수 없다.
  if (name === UNASSIGNED_LABEL) {
    return { error: `'${UNASSIGNED_LABEL}'은 폴더 이름으로 쓸 수 없습니다.` };
  }
  if (name.length > MAX_NAME_LENGTH) {
    return { error: `폴더 이름은 ${MAX_NAME_LENGTH}자 이하로 입력해 주세요.` };
  }
  return { name };
}

export async function createFolder(
  formData: FormData,
): Promise<FolderFormState> {
  const parsed = parseFolderName(formData);
  if ("error" in parsed) return { ok: false, error: parsed.error };

  const result = await addFolder(parsed.name);
  if (!result.ok) {
    return { ok: false, error: "같은 이름의 폴더가 이미 있습니다." };
  }

  // 사이드바 등 폴더 목록을 쓰는 화면이 바로 새 목록을 보도록 캐시를 만료시킨다.
  updateTag(FOLDERS_TAG);
  return { ok: true };
}

export async function updateFolder(
  id: string,
  formData: FormData,
): Promise<FolderFormState> {
  if (typeof id !== "string" || !id) {
    return { ok: false, error: "폴더를 찾을 수 없습니다." };
  }
  const parsed = parseFolderName(formData);
  if ("error" in parsed) return { ok: false, error: parsed.error };

  const result = await renameFolder(id, parsed.name);
  if (!result.ok) {
    return {
      ok: false,
      error:
        result.reason === "duplicate"
          ? "같은 이름의 폴더가 이미 있습니다."
          : "폴더를 찾을 수 없습니다. 이미 삭제되었을 수 있습니다.",
    };
  }

  updateTag(FOLDERS_TAG);
  return { ok: true };
}

// redirectHome: 삭제하는 폴더의 페이지를 보고 있던 경우, 사라진 페이지 대신 인덱스로 보낸다.
export async function deleteFolder(
  id: string,
  redirectHome: boolean,
): Promise<void> {
  if (typeof id !== "string" || !id) return;
  await removeFolder(id);
  updateTag(FOLDERS_TAG);
  if (redirectHome === true) redirect("/");
}
