export interface FileNodeType {
  name: string;
  type: "file" | "folder";
  children?: FileNodeType[];
}