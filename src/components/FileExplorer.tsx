import FileNode from "./fileNode";
import { fileData } from "../data/fileData";

const FileExplorer = () => {
  return (
    <div className="bg-gray-800 text-white p-4 rounded-lg w-96">
      <h2 className="text-xl font-bold mb-4">
        File Explorer
      </h2>

      {fileData.map((item, index) => (
        <FileNode
          key={`${item.name}-${index}`}
          node={item}
        />
      ))}
    </div>
  );
};

export default FileExplorer;