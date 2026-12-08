"use server";

import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { addFolder, FOLDERS_TAG, removeFolder } from "./folders";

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

export type CreateFolderState = { ok: boolean; error?: string };

const MAX_NAME_LENGTH = 20;

export async function createFolder(
  formData: FormData,
): Promise<CreateFolderState> {
  const raw = formData.get("name");
  const name = typeof raw === "string" ? raw.trim() : "";

  if (!name) return { ok: false, error: "폴더 이름을 입력해 주세요." };
  if (name.length > MAX_NAME_LENGTH) {
    return {
      ok: false,
      error: `폴더 이름은 ${MAX_NAME_LENGTH}자 이하로 입력해 주세요.`,
    };
  }

  const result = await addFolder(name);
  if (!result.ok) {
    return { ok: false, error: "같은 이름의 폴더가 이미 있습니다." };
  }

  // 사이드바 등 폴더 목록을 쓰는 화면이 바로 새 목록을 보도록 캐시를 만료시킨다.
  updateTag(FOLDERS_TAG);
  return { ok: true };
}
