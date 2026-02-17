# Schema

Define database schema with TypeScript and sync to SQLite automatically.

## Define Model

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

Use `.pk()` to define your own primary key (instead of default `id`):

```typescript
const Product = model("products", {
  sku: string().pk(),        // sku is primary key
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

| Modifier | Description |
|----------|-------------|
| `.optional()` | Optional value (nullable) |
| `.default(v)` | Default value |
| `.nullable()` | Allows null |
| `.array()` | Array of values |
| `.pk()` | Set as Primary Key |

## Sync Schema

```typescript
db.register(User);

// Safe mode (adds new columns only)
db.sync();

// Force mode (drops and recreates)
db.sync({ force: true });

// Dry run (see SQL without executing)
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
