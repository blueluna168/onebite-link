"use client";

import { updateFolder } from "@/lib/actions";
import type { Folder } from "@/lib/types";
import FolderNameForm from "./folder-name-form";
import Modal from "./modal";

type EditFolderModalProps = {
  folder: Folder;
  onClose: () => void;
};

export default function EditFolderModal({
  folder,
  onClose,
}: EditFolderModalProps) {
  return (
    <Modal title="폴더 이름 수정" onClose={onClose}>
      <FolderNameForm
        defaultValue={folder.name}
        submit={(formData) => updateFolder(folder.id, formData)}
        onClose={onClose}
      />
    </Modal>
  );
}
