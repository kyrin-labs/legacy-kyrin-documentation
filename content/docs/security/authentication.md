# Simplified Auth Guide

เอกสารนี้ครอบคลุมการใช้งาน **Auth** class ของ Kyrin ที่รวม JWT, Session, RBAC และ OAuth2 เข้าด้วยกันอย่างง่ายดาย

## Table of Contents

1. [Getting Started](#getting-started)
2. [JWT Authentication](#jwt-authentication)
3. [Session Management](#session-management)
4. [RBAC (Role-Based Access Control)](#rbac)
5. [OAuth2](#oauth2)
6. [Complete Example](#complete-example)

---

## Getting Started

### Installation & Setup

```typescript
import { createAuth } from "kyrin/auth";

const auth = createAuth({
  jwtSecret: "your-secret-key",
  sessionTtl: 3600,
  sessionRefreshThreshold: 300
});
```

### Auth Interface

```typescript
interface Auth {
  signToken(userId: string, data?: Partial<TokenPayload>): Promise<TokenPair>;
  verifyToken(token: string): Promise<TokenPayload | null>;
  verifyAccessToken(token: string): Promise<TokenPayload | null>;
  verifyRefreshToken(token: string): Promise<TokenPayload | null>;
  
  createSession(userId: string, data?: Partial<SessionData>): Session;
  getSession(id: string): Session | null;
  refreshSession(id: string): Session | null;
  updateSession(id: string, data: Partial<SessionData>): Session | null;
  destroySession(id: string): boolean;
  getUserSessions(userId: string): Session[];
  
  roles: RoleManager;
  oauth: OAuthManager;
}

interface RoleManager {
  define(name: string, permissions: Permission[], inherits?: string[]): void;
  get(name: string): Role | undefined;
  list(): Role[];
  assign(userId: string, roles: string[]): void;
  getNames(userId: string): string[];
  getPermissions(userId: string): Permission[];
  hasPermission(userId: string, permission: Permission): boolean;
  hasAnyPermission(userId: string, permissions: Permission[]): boolean;
  hasAllPermissions(userId: string, permissions: Permission[]): boolean;
  hasRole(userId: string, roleName: string): boolean;
  hasAnyRole(userId: string, roleNames: string[]): boolean;
  revoke(userId: string): void;
  clear(): void;
}

interface OAuthManager {
  configure(config: OAuthConfig): void;
  getConfig(provider: OAuthProvider): OAuthConfig | undefined;
  getAuthUrl(provider: OAuthProvider, state: string): string;
  exchangeToken(provider: OAuthProvider, code: string): Promise<OAuthTokens | null>;
  getUser(provider: OAuthProvider, accessToken: string): Promise<OAuthUserInfo | null>;
  refresh(provider: OAuthProvider, refreshToken: string): Promise<OAuthTokens | null>;
  createState(): string;
}
```

---

## JWT Authentication

### Signing Tokens

```typescript
const tokens = await auth.signToken("user-123", {
  role: "admin",
  permissions: ["read", "write", "delete"]
});

console.log(tokens);
// {
//   accessToken: "eyJhbG...",
//   refreshToken: "eyJhbG...",
//   expiresIn: 900
// }
```

### Verifying Tokens

```typescript
const payload = await auth.verifyToken(accessToken);

if (payload) {
  console.log(payload.sub);       // "user-123"
  console.log(payload.role);      // "admin"
  console.log(payload.permissions); // ["read", "write", "delete"]
}
```

### Access & Refresh Tokens

```typescript
const accessPayload = await auth.verifyAccessToken(token);
const refreshPayload = await auth.verifyRefreshToken(token);
```

---

## Session Management

### Creating Sessions

```typescript
const session = auth.createSession("user-123", {
  role: "admin",
  lastLogin: Date.now()
});

console.log(session.id);       // "sess_xxx"
console.log(session.userId);   // "user-123"
console.log(session.data);     // { role: "admin", lastLogin: ... }
```

### Managing Sessions

```typescript
const session = auth.getSession("sess_xxx");

const updated = auth.updateSession("sess_xxx", {
  lastActivity: Date.now()
});

const refreshed = auth.refreshSession("sess_xxx");

const destroyed = auth.destroySession("sess_xxx");

const userSessions = auth.getUserSessions("user-123");
```

---

## RBAC

### Defining Roles

```typescript
auth.roles.define("admin", ["*"]);
auth.roles.define("moderator", ["read:all", "write:posts", "delete:posts"]);
auth.roles.define("user", ["read:own", "update:own"]);
auth.roles.define("guest", ["read:public"]);

auth.roles.define("superadmin", ["manage:users"], ["admin"]);
```

### Assigning Roles

```typescript
auth.roles.assign("user-123", ["user"]);
auth.roles.assign("admin-456", ["admin"]);
```

### Checking Permissions

```typescript
const permissions = auth.roles.getPermissions("user-123");

const canRead = auth.roles.hasPermission("user-123", "read:own");
const canDelete = auth.roles.hasPermission("user-123", "delete:posts");

const hasAny = auth.roles.hasAnyPermission("user-123", ["read:own", "write:own"]);
const hasAll = auth.roles.hasAllPermissions("user-123", ["read:own", "update:own"]);
```

### Checking Roles

```typescript
const isAdmin = auth.roles.hasRole("user-123", "admin");
const isSuper = auth.roles.hasAnyRole("user-123", ["admin", "superadmin"]);
```

### Listing Roles

```typescript
const role = auth.roles.get("admin");
const allRoles = auth.roles.list();
const userRoles = auth.roles.getNames("user-123");
```

### Revoking & Clearing

```typescript
auth.roles.revoke("user-123");
auth.roles.clear();
```

---

## OAuth2

### Configuration

```typescript
auth.oauth.configure({
  provider: "google",
  clientId: "your-client-id",
  clientSecret: "your-client-secret",
  redirectUri: "https://your-app.com/auth/callback",
  scope: ["openid", "email", "profile"]
});
```

### Authorization Flow

```typescript
const state = auth.oauth.createState();
const authUrl = auth.oauth.getAuthUrl("google", state);

const tokens = await auth.oauth.exchangeToken("google", "authorization-code");
const userInfo = await auth.oauth.getUser("google", tokens!.accessToken);

console.log(userInfo);
// { id: "...", email: "...", name: "...", picture: "..." }
```

### Token Refresh

```typescript
const newTokens = await auth.oauth.refresh("google", refreshToken);
```

---

## Complete Example

```typescript
import { createAuth } from "kyrin/auth";

const auth = createAuth({
  jwtSecret: process.env.JWT_SECRET!,
  sessionTtl: 3600,
  sessionRefreshThreshold: 300
});

auth.roles.define("admin", ["*"]);
auth.roles.define("user", ["read:own", "update:own"]);

async function login(userId: string, role: string) {
  auth.roles.assign(userId, [role]);
  
  const tokens = await auth.signToken(userId, { role });
  const session = auth.createSession(userId, { role });
  
  return { tokens, sessionId: session.id };
}

async function handleOAuthLogin(provider: string, code: string) {
  const config = auth.oauth.getConfig(provider as any);
  const tokens = await auth.oauth.exchangeToken(provider as any, code);
  const userInfo = await auth.oauth.getUser(provider as any, tokens!.accessToken);
  
  const session = auth.createSession(userInfo!.id, {
    provider,
    email: userInfo!.email
  });
  
  return { sessionId: session.id, userInfo };
}

async function checkAccess(userId: string, permission: string) {
  return auth.roles.hasPermission(userId, permission);
}
```

---

## Summary

| Feature | Method |
|---------|--------|
| JWT Sign | `auth.signToken()` |
| JWT Verify | `auth.verifyToken()`, `auth.verifyAccessToken()`, `auth.verifyRefreshToken()` |
| Session | `auth.createSession()`, `auth.getSession()`, `auth.refreshSession()`, `auth.destroySession()` |
| RBAC | `auth.roles.define()`, `auth.roles.assign()`, `auth.roles.hasPermission()`, etc. |
| OAuth2 | `auth.oauth.configure()`, `auth.oauth.getAuthUrl()`, `auth.oauth.exchangeToken()`, etc. |

Auth class รวมทุกอย่างไว้ในที่เดียว ทำให้การจัดการ authentication และ authorization ง่ายและเป็นระเบียบ