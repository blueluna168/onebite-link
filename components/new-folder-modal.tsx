"use client";

import { createFolder } from "@/lib/actions";
import FolderNameForm from "./folder-name-form";
import Modal from "./modal";

type NewFolderModalProps = {
  onClose: () => void;
};

export default function NewFolderModal({ onClose }: NewFolderModalProps) {
  return (
    <Modal title="새 폴더" onClose={onClose}>
      <FolderNameForm submit={createFolder} onClose={onClose} />
    </Modal>
  );
}
