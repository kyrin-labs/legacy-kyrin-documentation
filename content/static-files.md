# Static Files

Serve static files (CSS, JS, images) จาก directory

## การใช้งาน

```typescript
// Basic - serve files from ./public at root
app.static("./public");

// With prefix - serve at /assets/*
app.static("./assets", { prefix: "/assets" });
```

## โครงสร้างไฟล์

```
project/
├── public/
│   ├── index.html
│   ├── style.css
│   └── app.js
├── src/
│   └── index.ts
```

```typescript
app.static("./public");

// Accessible at:
// GET /          -> public/index.html
// GET /style.css -> public/style.css
// GET /app.js    -> public/app.js
```

## Security

- ป้องกัน directory traversal (ไม่สามารถเข้าถึงไฟล์นอก root directory ได้)
- Directory listing ถูก disable โดยอัตโนมัติ
