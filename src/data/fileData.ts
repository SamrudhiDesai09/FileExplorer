import type { FileNodeType } from "../types/fileNode";

export const fileData: FileNodeType[] = [
  {
    name: "src",
    type: "folder",
    children: [
      {
        name: "components",
        type: "folder",
        children: [
          { name: "Button.tsx", type: "file" },
          { name: "Input.tsx", type: "file" },
          { name: "Navbar.tsx", type: "file" },
        ],
      },
      {
        name: "pages",
        type: "folder",
        children: [
          { name: "Home.tsx", type: "file" },
          { name: "Profile.tsx", type: "file" },
          { name: "About.tsx", type: "file" },
        ],
      },
      {
        name: "hooks",
        type: "folder",
        children: [
          { name: "useAuth.ts", type: "file" },
          { name: "useTheme.ts", type: "file" },
        ],
      },
      {
        name: "assets",
        type: "folder",
        children: [
          {
            name: "images",
            type: "folder",
            children: [
              { name: "logo.png", type: "file" },
              { name: "banner.jpg", type: "file" },
            ],
          },
        ],
      },
      { name: "App.tsx", type: "file" },
      { name: "main.tsx", type: "file" },
    ],
  },
];