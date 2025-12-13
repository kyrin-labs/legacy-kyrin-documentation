import { defineConfig } from "vitepress";

// https://vitepress.dev/reference/site-config
import fs from "node:fs";
import path from "node:path";

function getSidebar() {
  const docsPath = path.resolve(__dirname, "../docs");
  const groups = fs
    .readdirSync(docsPath)
    .filter((file) => fs.statSync(path.join(docsPath, file)).isDirectory());

  const sidebar = [];

  for (const group of groups) {
    const groupPath = path.join(docsPath, group);
    const files = fs
      .readdirSync(groupPath)
      .filter((file) => file.endsWith(".md"));

    const items = files.map((file) => {
      const name = file.replace(".md", "");
      // Convert dashes to spaces and capitalize for display
      const text = name
        .split("-")
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");
      return {
        text: text,
        link: `/docs/${group}/${name}`,
      };
    });

    if (items.length > 0) {
      // Convert group folder name to Title Case (e.g. "core-concepts" -> "Core Concepts")
      const groupTitle = group
        .split("-")
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");

      sidebar.push({
        text: groupTitle,
        collapsed: false,
        items: items,
      });
    }
  }

  return sidebar;
}

export default defineConfig({
  title: "Kyrin Framework",
  description: "A High-Performance Framework for Bun",
  cleanUrls: true,
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    nav: [
      { text: "Home", link: "/" },
      { text: "Docs", link: "/docs/writing-essentials/quick-start" },
      { text: "Blog", link: "/blog/" },
      { text: "Admin", link: "/admin/index.html", target: "_blank" },
    ],

    sidebar: {
      "/docs/": getSidebar(),
      "/blog/": [
        {
          text: "Blog",
          items: [{ text: "All Posts", link: "/blog/" }],
        },
      ],
    },

    socialLinks: [
      {
        icon: "github",
        link: "https://github.com/kyrinjs/Kyrin",
      },
    ],

    footer: {
      message: "Released under the MIT License.",
      copyright: "Copyright © 2025 Kyrin Team",
    },

    logo: "/logo.svg",
    siteTitle: "Kyrin",
    search: {
      provider: "local",
    },
  },
});
