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

## SPA Support

สำหรับ Single Page Applications:

```typescript
app.static("./public", { 
  prefix: "/",
  index: "index.html"  // Fallback to index.html for client-side routing
});
```

## Security

- ป้องกัน directory traversal (ไม่สามารถเข้าถึงไฟล์นอก root directory ได้)
- Directory listing ถูก disable โดยอัตโนมัติ
- ไฟล์ที่ไม่พบจะ return 404
