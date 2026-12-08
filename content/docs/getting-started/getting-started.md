# Getting Started

::: danger End of life
**Kyrin 0.0.x is no longer developed.** Only fixes for "cannot install / cannot run" land on this line.

- Use the final release: `npm i kyrin@0.0.1-experimental.16` (or `kyrin@legacy`)
- `0.0.1-experimental.15` and older ship a broken scaffold — **do not use**
- Full source: branch [`legacy/v0`](https://github.com/kyrin-labs/legacy-kyrin/tree/legacy/v0) and the `v0.0.1-experimental.*` tags
- **Not on npm yet** — publication is pending an internal issue. This page will be updated once it is live.
:::

Welcome to Kyrin — a minimal, fast web framework for [Bun](https://bun.sh).

This guide will walk you through installation, creating your first app, and the core concepts you need to know.

## Requirements

- [Bun](https://bun.sh) >= 1.0.0

If you haven't installed Bun yet, run:

```bash
curl -fsSL https://bun.sh/install | bash
```

## Installation

Create a new project using kyrin spawn:

```bash
# Interactive mode (with global install)
kyrin spawn

# Or without global install
bunx kyrin spawn

# With options
bunx kyrin spawn my-app --db=sqlite
```

That's it. No build step, no config files, no headaches.

## Hello World

Your project is already set up with `src/index.ts`. Open it:

```typescript
import { Kyrin } from "kyrin";

const app = new Kyrin({ development: true });

app.get("/", () => ({ message: "Hello Kyrin! 🐉" }));

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
```

Run it:

```bash
bun run dev
```

Open `http://localhost:3000` and you should see your greeting.

## Project Structure

Kyrin doesn't enforce any particular project structure. You can organize your code however you want. That said, here's a sensible layout for larger apps:

```
my-app/
├── src/
│   ├── routes/
│   │   ├── users.ts
│   │   └── posts.ts
│   ├── middleware/
│   │   └── auth.ts
│   └── index.ts
├── package.json
└── tsconfig.json
```

## Basic Configuration

The `Kyrin` constructor accepts an optional config object:

```typescript
const app = new Kyrin({
  port: 3000, // default: 3000
  hostname: "localhost", // default: "localhost"
  development: true, // default: false
  onError: (err, c) => c.json({ error: err.message }, 500), // custom error handler
});
```

You can also pass the port directly to `listen()`:

```typescript
app.listen(8080); // overrides the config port
```

## Development Mode

Control error response visibility with the `development` option.

### Usage

```typescript
import { Kyrin } from "kyrin";

const app = new Kyrin({ development: true });  // Show error details
const app = new Kyrin({ development: false }); // Hide error details (default)
```

### Response Comparison

#### `development: false` (Production)
```
Internal Server Error
```

#### `development: true` (Development)
```
Error: TypeError: undefined is not an object

TypeError: undefined is not an object
    at <anonymous> (/src/handlers/user.ts:36:21)
    at handleRequest (/node_modules/kyrin/src/core/kyrin.ts:228:44)
```

### Recommendation

```typescript
const app = new Kyrin({
  development: process.env.NODE_ENV !== "production",
});
```

## Returning Responses

Kyrin automatically handles different return types:

```typescript
// Return an object → JSON response (application/json)
app.get("/json", () => ({ message: "Hello" }));

// Return a string → text response (text/plain)
app.get("/text", () => "Hello");

// Return null or undefined → 204 No Content
app.delete("/item/:id", () => null);

// Return a Response object → sent as-is
app.get("/custom", () => new Response("Custom", { status: 201 }));
```

You can also use the context helpers:

```typescript
app.get("/data", (c) => c.json({ ok: true }));
app.get("/page", (c) => c.html("<h1>Hello</h1>"));
app.get("/message", (c) => c.send("Plain text"));
```

## What's Next?

Now that you have Kyrin running, explore these topics:

- **[Routes](../fundamental/routes.md)** — Define paths, handle params, group routes
- **[Handlers](../fundamental/handler.md)** — Work with the Context object, parse bodies, send responses
- **[Middleware](../fundamental/middleware.md)** — Add global logic, use hooks, create protected routes
- **[Database](../fundamental/database.md)** — Query SQLite with a clean, type-safe API

## Quick Reference

Here's a complete mini-app showing the main features:

```typescript
import { Kyrin, cors, database } from "kyrin";

const app = new Kyrin({ development: true });
const db = database("sqlite:./app.db");

// Middleware
app.use(cors());

// Hooks
app.onRequest((c) => {
  c.store.start = Date.now();
});

app.onResponse((c) => {
  console.log(`${c.method} ${c.path} - ${Date.now() - c.store.start}ms`);
});

// Routes
app.get("/", () => ({ status: "ok" }));

app.get("/users", async () => {
  const users = await db.query("SELECT * FROM users");
  return { users };
});

app.get("/users/:id", async (c) => {
  const user = await db.queryOne("SELECT * FROM users WHERE id = ?", [
    c.param("id"),
  ]);
  if (!user) return c.json({ error: "Not found" }, 404);
  return user;
});

app.post("/users", async (c) => {
  const { name, email } = await c.body<{ name: string; email: string }>();
  const result = await db.run(
    "INSERT INTO users (name, email) VALUES (?, ?)",
    [name, email],
  );
  return { id: result.lastInsertRowid };
});

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
```

> `database()` takes a connection string. If you prefer to attach the database to
the app instead (so you can use `app.db()`), pass a config object:
>
> ```typescript
> const app = new Kyrin({
>   database: { type: "sqlite", filename: "./app.db" },
> });
> ```
>
> The constructor does **not** accept a connection string — a raw string such as
> `database: "sqlite:./app.db"` throws. Use `database()` for that form.

## Request Validation

Validate request bodies with Zod schemas:

```typescript
import { z } from "zod";
import { schema, string } from "kyrin";

const userSchema = schema({
  name: string().min(2),
  email: string().email()
});

app.post("/users", userSchema, (c) => {
  const body = c.body(); // Already validated & typed
  return c.json({ created: body.name });
});
```

On validation failure, Kyrin automatically returns 400 Bad Request.

## Static Files

Serve static assets:

```typescript
// Serve files from ./public directory
app.static("./public");

// With URL prefix
app.static("./public", { prefix: "/assets" });
```

## Custom Error Handler

Handle errors globally:

```typescript
const app = new Kyrin({
  onError: (err, c) => {
    return c.json({ error: err.message }, 500);
  }
});
```
