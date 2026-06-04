import { useState } from "react";
import type { FileNodeType } from "../types/fileNode";

interface Props {
  node: FileNodeType;
}

const FileNode = ({ node }: Props) => {
  const [isOpen, setIsOpen] = useState(false);

  const isFolder = node.type === "folder";

  return (
    <div className="ml-4">
      <div
        onClick={() => isFolder && setIsOpen(!isOpen)}
        className={`flex items-center gap-2 py-1
          ${isFolder ? "cursor-pointer hover:text-blue-400" : ""}
        `}
      >
        {isFolder ? (isOpen ? "📂" : "📁") : "📄"}
        <span>{node.name}</span>
      </div>

      {isOpen &&
        node.children?.map((child, index) => (
          <FileNode
            key={`${child.name}-${index}`}
            node={child}
          />
        ))}
    </div>
  );
};

export default FileNode;