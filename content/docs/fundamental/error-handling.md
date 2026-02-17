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

## Validation Errors

ร่วมกับ Zod validation:

```typescript
import { z } from "zod";

const app = new Kyrin({
  onError: (err, c) => {
    if (err.name === "ZodError") {
      return c.json({ 
        error: "Validation failed", 
        issues: err.issues 
      }, 400);
    }
    return c.json({ error: err.message }, 500);
  }
});

const userSchema = z.object({ name: z.string() });
app.post("/users", userSchema, (c) => {
  const body = c.body();
  return c.json(body);
});
```

## Default Behavior

ถ้าไม่กำหนด `onError`:
- **Development mode**: แสดง error details พร้อม stack trace
- **Production mode**: แสดง "Internal Server Error" เท่านั้น
