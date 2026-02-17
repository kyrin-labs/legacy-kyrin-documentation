# Error Handling

กำหนด custom error handler เพื่อจัดการ error ทั้งหมดในแอป

## การใช้งาน

```typescript
const app = new Kyrin({
  onError: (err, c) => {
    console.error(err);
    return c.json({ error: err.message }, 500);
  }
});
```

## ตัวอย่าง Advanced

```typescript
const app = new Kyrin({
  onError: (err, c) => {
    // Validation errors
    if (err.name === "ZodError") {
      return c.json({ error: "Invalid input", details: err.issues }, 400);
    }
    
    // Custom error types
    if (err instanceof AuthError) {
      return c.json({ error: "Unauthorized" }, 401);
    }
    
    // Default
    return c.json({ error: "Internal server error" }, 500);
  }
});
```

## Default Behavior

ถ้าไม่กำหนด `onError`:
- **Development mode**: แสดง error details พร้อม stack trace
- **Production mode**: แสดง "Internal Server Error" เท่านั้น
