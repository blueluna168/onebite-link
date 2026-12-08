export type Folder = {
  id: string;
  name: string;
};

// 폴더가 지정되지 않았거나, 지정된 폴더가 삭제된 링크를 모아 보여줄 때 쓰는 이름.
// 실제 폴더가 아니라서 수정·삭제할 수 없다.
export const UNASSIGNED_LABEL = "미지정";

export type LinkItem = {
  id: string;
  title: string;
  url: string;
  description: string;
  folderId: string;
  // 오픈 그래프에서 가져온 썸네일 주소. 없는 링크도 있다.
  image?: string | null;
};
