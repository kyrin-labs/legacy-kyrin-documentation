# Schema

กำหนด database schema ด้วย TypeScript แล้ว sync ไปยัง SQLite อัตโนมัติ

## กำหนด Model

```typescript
import { model, string, number, boolean, date } from "kyrin";

const User = model("users", {
  id: number(),
  name: string(),
  email: string().optional(),
  isActive: boolean().default(true),
  tags: string().array(),
  metadata: date()
});
```

## Custom Primary Key

ใช้ `.pk()` เพื่อกำหนด primary key เอง (แทน default `id`):

```typescript
const Product = model("products", {
  sku: string().pk(),        // sku เป็น primary key
  name: string(),
  price: number()
});

const Order = model("orders", {
  orderNumber: string().pk(),  // custom PK
  customer: string(),
  total: number()
});
```

## Modifiers

| Modifier | คำอธิบาย |
|----------|----------|
| `.optional()` | ค่า optional (nullable) |
| `.default(v)` | Default value |
| `.nullable()` | รองรับ null |
| `.array()` | Array of values |
| `.pk()` | กำหนดเป็น Primary Key |

## Sync Schema

```typescript
db.register(User);

// Safe mode (เพิ่ม column ใหม่เท่านั้น)
db.sync();

// Force mode (ลบแล้วสร้างใหม่)
db.sync({ force: true });

// Dry run (ดู SQL ที่จะ run)
db.sync({ dryRun: true });
```

## CRUD Operations

```typescript
// Create
const user = User.create(db, { name: "John", email: "john@example.com" });

// Find all
const users = User.findAll(db);

// Find with filter
const activeUsers = User.findAll(db, { isActive: true });

// Find one
const user = User.findOne(db, { email: "john@example.com" });

// Update
User.update(db, { id: 1 }, { name: "Jane" });

// Delete
User.delete(db, { id: 1 });
```
