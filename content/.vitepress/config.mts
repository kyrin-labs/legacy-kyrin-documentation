import { defineConfig } from "vitepress";

// https://vitepress.dev/reference/site-config
import fs from "node:fs";
import path from "node:path";

function getSidebar() {
  const docsPath = path.resolve(__dirname, "../docs");
  const groups = fs
    .readdirSync(docsPath)
    .filter((file) => fs.statSync(path.join(docsPath, file)).isDirectory());

  // Define sidebar order priority (only show these folders)
  const orderPriority = ["getting-started", "fundamental", "security", "testing"];

  // Define explicit file order within specific groups
  const fileOrder: Record<string, string[]> = {
    "getting-started": ["why-kyrin", "getting-started"],
    fundamental: ["routes", "handler", "middleware", "database", "sql-builder", "schema", "static-files", "cli"],
    security: ["authentication", "session", "rbac", "oauth2"],
    testing: ["getting-started", "expect", "mocking"],
  };

  // Explicit labels for names that auto-title-casing gets wrong (CLI, RBAC, ...)
  const labelOverrides: Record<string, string> = {
    cli: "CLI",
    rbac: "RBAC",
    oauth2: "OAuth 2.0",
    "sql-builder": "SQL Builder",
    sql: "SQL",
    jwt: "JWT",
    api: "API",
    "why-kyrin": "Why Kyrin?",
  };

  // Filter and sort groups by priority
  const filteredGroups = groups.filter((g) => orderPriority.includes(g));
  filteredGroups.sort(
    (a, b) => orderPriority.indexOf(a) - orderPriority.indexOf(b),
  );

  const sidebar = [];

  for (const group of filteredGroups) {
    const groupPath = path.join(docsPath, group);
    const files = fs
      .readdirSync(groupPath)
      .filter((file) => file.endsWith(".md"));

    // Normalize names (without extension) and apply explicit ordering if provided
    const names = files.map((file) => file.replace(".md", ""));
    const orderedNames = [];
    const priority = fileOrder[group] || [];
    for (const n of priority) {
      if (names.includes(n)) orderedNames.push(n);
    }
    for (const n of names) {
      if (!orderedNames.includes(n)) orderedNames.push(n);
    }

    const items = orderedNames.map((name) => {
      // Convert dashes to spaces and capitalize, unless we have an override
      const text =
        labelOverrides[name] ??
        name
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
  description: "A simple, fast web framework for Bun.",
  cleanUrls: true,
  head: [
    ["link", { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" }],
  ],
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    nav: [
      { text: "Home", link: "/" },
      { text: "Docs", link: "/docs/getting-started/why-kyrin" },
      { text: "Blog", link: "/blog/" },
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
      copyright: "Copyright © 2026 Kyrin Team",
    },

    logo: "/logo.svg",
    siteTitle: "Kyrin",
    search: {
      provider: "local",
    },
  },
});
