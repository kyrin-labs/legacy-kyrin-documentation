# Simplified Test Guide

เอกสารนี้ครอบคลุมการใช้งาน **Test** utilities ของ Kyrin ที่รวม TestApp, TestClient, expect() และ mocking เข้าด้วยกัน

## Table of Contents

1. [Getting Started](#getting-started)
2. [TestApp](#testapp)
3. [TestClient](#testclient)
4. [Expect Helpers](#expect-helpers)
5. [Mocking Utilities](#mocking-utilities)
6. [Request Hooks](#request-hooks)
7. [Complete Example](#complete-example)

---

## Getting Started

### Installation

```typescript
import { createApp, TestApp, TestClient, expect } from "kyrin/test";
import { spying, stubbing, MockDatabase, MockResponse, mockRequest, createMockContext } from "kyrin/test";
```

---

## TestApp

TestApp เป็น lightweight app instance สำหรับ testing

### Creating TestApp

```typescript
const app = createApp();
```

### Registering Routes

```typescript
app.get("/users", () => ({ users: [] }));
app.get("/users/:id", (c) => ({ id: c.param("id") }));
app.post("/users", () => ({ created: true }));
app.put("/users/:id", (c) => ({ updated: true }));
app.patch("/users/:id", (c) => ({ patched: true }));
app.delete("/users/:id", () => ({ deleted: true }));

app.on("GET", "/custom", (c) => ({ method: "GET" }));
app.all("/fallback", (c) => ({ fallback: true }));
```

### Using Middlewares

```typescript
app.use(async (c, next) => {
  c.set.headers["X-Custom"] = "value";
  await next();
});
```

### Getting TestClient

```typescript
const client = app.getClient();
```

---

## TestClient

TestClient สำหรับทำ HTTP requests ใน tests

### Making Requests

```typescript
const client = app.getClient();

const res = await client.get("/users");
const res = await client.get("/users?page=1&limit=10");

const res = await client.post("/users", { name: "John" });
const res = await client.post("/users", { name: "John" }, { "Authorization": "Bearer token" });

const res = await client.put("/users/1", { name: "Jane" });

const res = await client.patch("/users/1", { name: "Updated" });

const res = await client.delete("/users/1");
```

### TestResponse Interface

```typescript
interface TestResponse {
  status: number;
  headers: Record<string, string>;
  body: unknown;
}

const res = await client.get("/users");

console.log(res.status);   // 200
console.log(res.headers);  // { "content-type": "application/json" }
console.log(res.body);      // { users: [] }
```

---

## Expect Helpers

### expect()

```typescript
import { expect } from "kyrin/test";

expect(200).toBe(200);
expect({ a: 1 }).toEqual({ a: 1 });
expect("hello world").toContain("world");
expect(true).toBeTruthy();
expect(null).toBeFalsy();

expect(() => { throw new Error("fail"); }).toThrow();
expect(() => { throw new Error("fail"); }).toThrow("fail");
expect(() => { throw new Error("fail"); }).toThrow(/fail/);
```

### expectStatus()

```typescript
import { expectStatus } from "kyrin/test";

const res = await client.get("/users");

expectStatus(res.status).toBe(200);
```

### expectBody()

```typescript
import { expectBody } from "kyrin/test";

const res = await client.get("/users");

expectBody(res.body).toEqual({ users: [] });
expectBody(res.body).toContain("error");
```

---

## Mocking Utilities

### spy()

```typescript
import { spy } from "kyrin/test";

function add(a: number, b: number) {
  return a + b;
}

const mockAdd = spy(add);

mockAdd(1, 2);
console.log(mockAdd.mock.calls);  // [[1, 2]]

mockAdd.mockReturnValue(10);
mockAdd(1, 2);  // returns 10

mockAdd.mockResolvedValue("async result");
await mockAdd();  // returns "async result"

mockAdd.mockRejectedValue(new Error("fail"));
await mockAdd();  // throws Error("fail")

mockAdd.mockImplementation((a, b) => a * b);
mockAdd(2, 3);  // returns 6

mockAdd.reset();
mockAdd.restore();
```

### stub()

```typescript
import { stub } from "kyrin/test";

const mockObj = stub<{
  method: (x: number) => string;
  property: string;
}>();

mockObj.method(1);
mockObj.property;
console.log(mockObj.mock.calls);
```

### MockDatabase

```typescript
import { MockDatabase } from "kyrin/test";

const db = new MockDatabase();

db.setTableData("users", [
  { id: 1, name: "John", email: "john@example.com" },
  { id: 2, name: "Jane", email: "jane@example.com" }
]);

const allUsers = await db.from("users").all();
const firstUser = await db.from("users").first();
const user = await db.from("users").where("id", 1).first();

const newUser = await db.from("users").insert({ name: "Bob", email: "bob@example.com" });

db.clear();
```

### MockResponse

```typescript
import { MockResponse } from "kyrin/test";

const response = new MockResponse()
  .status(200)
  .json({ message: "success" })
  .header("X-Custom", "value")
  .build();

const textResponse = new MockResponse()
  .status(404)
  .text("Not Found")
  .build();
```

### mockRequest()

```typescript
import { mockRequest } from "kyrin/test";

const req = mockRequest();

const req = mockRequest({
  method: "POST",
  body: JSON.stringify({ name: "test" }),
  headers: { "Authorization": "Bearer token" }
});
```

### createMockContext()

```typescript
import { createMockContext } from "kyrin/test";

const ctx = createMockContext();

const ctx = createMockContext({
  path: "/api/users",
  method: "POST",
  params: { id: "123" },
  body: { name: "John" }
});

ctx.req;
ctx.method;
ctx.params;
ctx.store;
ctx.set.status;
ctx.set.headers;
ctx.path;
ctx.query("q");
ctx.param("id");
await ctx.body();
ctx.json({ data: true });
ctx.send("message");
ctx.notFound();
```

---

## Request Hooks

### onRequest()

```typescript
const app = createApp();

app.onRequest((c) => {
  c.req.headers.set("Authorization", "Bearer token");
});

app.onRequest((c) => {
  if (c.path === "/secret") {
    return new Response("Unauthorized", { status: 401 });
  }
});
```

---

## Complete Example

```typescript
import { createApp, expectStatus, expectBody, expect } from "kyrin/test";
import { spy, stub, MockDatabase } from "kyrin/test";

describe("User API", () => {
  let app: TestApp;
  let client: TestClient;
  let mockDb: MockDatabase;

  beforeEach(() => {
    app = createApp();
    mockDb = new MockDatabase();
    
    mockDb.setTableData("users", [
      { id: 1, name: "John", email: "john@example.com" }
    ]);

    app.use(async (c, next) => {
      c.set.headers["X-Test"] = "true";
      await next();
    });

    app.get("/users", () => ({ users: ["John", "Jane"] }));
    app.get("/users/:id", (c) => ({ id: c.param("id") }));
    app.post("/users", (c) => ({ created: true }));
    
    app.onRequest((c) => {
      if (c.path === "/secret") {
        return new Response("Forbidden", { status: 403 });
      }
    });

    client = app.getClient();
  });

  test("should get all users", async () => {
    const res = await client.get("/users");
    expectStatus(res.status).toBe(200);
    expectBody(res.body).toEqual({ users: ["John", "Jane"] });
  });

  test("should get user by id", async () => {
    const res = await client.get("/users/123");
    expectStatus(res.status).toBe(200);
    expectBody(res.body).toEqual({ id: "123" });
  });

  test("should create user", async () => {
    const res = await client.post("/users", { name: "NewUser" });
    expectStatus(res.status).toBe(200);
    expectBody(res.body).toEqual({ created: true });
  });

  test("should block secret path", async () => {
    const res = await client.get("/secret");
    expectStatus(res.status).toBe(403);
    expectBody(res.body).toBe("Forbidden");
  });

  test("should use spy", async () => {
    const myFunc = spy((x: number) => x * 2);
    myFunc(5);
    expect(myFunc.mock.calls).toEqual([[5]]);
  });

  test("should use stub", async () => {
    const api = stub<{ getUser: (id: number) => string }>();
    api.getUser(1);
    expect(api.mock.calls).toEqual([[1]]);
  });

  test("should query mock database", async () => {
    const users = await mockDb.from("users").all();
    expect(users.length).toBe(1);
    expect(users[0].name).toBe("John");
  });

  test("should use expect helper", () => {
    expect(1 + 1).toBe(2);
    expect({ a: 1 }).toEqual({ a: 1 });
    expect("hello").toContain("ell");
    expect(true).toBeTruthy();
    expect("").toBeFalsy();
  });
});
```

---

## Summary

| Utility | Method |
|---------|--------|
| Create App | `createApp()` |
| HTTP Methods | `client.get()`, `client.post()`, `client.put()`, `client.patch()`, `client.delete()` |
| Expect Status | `expectStatus(status).toBe(expected)` |
| Expect Body | `expectBody(body).toEqual(expected)`, `expectBody(body).toContain(str)` |
| Expect Generic | `expect(value).toBe()`, `.toEqual()`, `.toContain()`, `.toBeTruthy()`, `.toBeFalsy()`, `.toThrow()` |
| Spy | `spy(fn)`, `mockReturnValue()`, `mockResolvedValue()`, `mockImplementation()` |
| Stub | `stub<T>()`, `.mock.calls` |
| Mock DB | `MockDatabase`, `.from(table).all()`, `.first()`, `.where().first()`, `.insert()` |
| Mock Response | `MockResponse().status().json().header().build()` |
| Mock Request | `mockRequest({ method, body, headers })` |
| Mock Context | `createMockContext({ path, method, params, body })` |
| Request Hooks | `app.onRequest(handler)` |

Test utilities ของ Kyrin ครบในตัว ไม่ต้องติดตั้ง library เพิ่ม