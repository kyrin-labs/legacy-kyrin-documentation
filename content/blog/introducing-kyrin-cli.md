---
title: Introducing the Kyrin CLI
date: 2026-04-24
author: A70III
version: 0.0.1-experimental.14
---

# Introducing the Kyrin CLI

_April 24, 2026 · A70III_

---

We're excited to introduce the new **Kyrin CLI** — a fast and easy way to create new Kyrin projects.

## v0.0.1-experimental.14 Features

This release includes:

- **Kyrin CLI**: Interactive command-line tool to scaffold new projects
- **Simpler Setup**: No more manual configuration needed

## Quick Start

Create a new project in seconds:

```bash
# Without global install (recommended)
bunx kyrin spawn my-project

# Or with global install
npm install -g kyrin
kyrin spawn my-project
```

The CLI will prompt you for:

1. **Project name** - Your project directory
2. **Database** - Choose from SQLite, PostgreSQL, MySQL, or None

## Available Options

```bash
# Interactive mode
bunx kyrin spawn

# With options
bunx kyrin spawn my-project --db=sqlite
bunx kyrin spawn my-project --db=postgres
bunx kyrin spawn my-project --db=mysql
bunx kyrin spawn my-project --db=none
```

## What's Created

After running `kyrin spawn`, you'll get a ready-to-use project:

```
my-project/
├── src/
│   └── index.ts      # Your server entry point
├── .gitignore
├── package.json
└── tsconfig.json
```

## Running Your Project

```bash
cd my-project
bun run dev
```

Your server will start at `http://localhost:3000`.

## References

- Commit: `48d7606` - [release: v0.0.1-experimental.14](https://github.com/kyrinjs/kyrin/commit/48d7606)
- Commit: `9534f8a` - [release: v0.0.1-experimental.13](https://github.com/kyrinjs/kyrin/commit/9534f8a)
- Commit: `3a05b10` - [release: v0.0.1-experimental.12](https://github.com/kyrinjs/kyrin/commit/3a05b10)
- Commit: `684f06f` - [release: v0.0.1-experimental.11](https://github.com/kyrinjs/kyrin/commit/684f06f)
- Commit: `9b10fa5` - [release: v0.0.1-experimental.10](https://github.com/kyrinjs/kyrin/commit/9b10fa5)
- Commit: `f4df083` - [fix: add bin field for kyrin CLI](https://github.com/kyrinjs/kyrin/commit/f4df083)
- Commit: `a9208a2` - [fix: add @types/prompts and fix type errors](https://github.com/kyrinjs/kyrin/commit/a9208a2)
- Commit: `90748f6` - [feat: add kyrin spawn CLI](https://github.com/kyrinjs/kyrin/commit/90748f6)
- npm: [kyrin@0.0.1-experimental.14](https://www.npmjs.com/package/kyrin/v/0.0.1-experimental.14)

Stay tuned for more updates!