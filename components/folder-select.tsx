import type { Folder } from "@/lib/types";

type FolderSelectProps = {
  id: string;
  name: string;
  folders: Folder[];
};

export default function FolderSelect({ id, name, folders }: FolderSelectProps) {
  return (
    <select
      id={id}
      name={name}
      required
      defaultValue=""
      className="h-10 w-full rounded-md border border-zinc-300 bg-background px-3 text-sm focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-foreground dark:border-zinc-700"
    >
      <option value="" disabled>
        폴더를 선택하세요
      </option>
      {folders.map((folder) => (
        <option key={folder.id} value={folder.id}>
          {folder.name}
        </option>
      ))}
    </select>
  );
}
