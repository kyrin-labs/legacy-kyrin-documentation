# Request Validation

Validate request body with Zod schema directly in route definition.

## Usage

```typescript
import { z } from "zod";

const userSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  age: z.number().optional()
});

// Pass schema as 2nd argument
app.post("/users", userSchema, (c) => {
  const body = c.body(); // Type: { name: string, email: string, age?: number }
  return c.json({ created: body.name });
});
```

## Type Safety

Schema provides automatic TypeScript type inference:

```typescript
app.post("/users", userSchema, (c) => {
  const data = c.body();
  // data is typed from the schema
  console.log(data.name);     // string
  console.log(data.email);    // string  
  console.log(data.age);      // number | undefined
});
```

## Error Handling

If validation fails, it throws an error to the error handler:

```typescript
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
```

## Supported HTTP Methods

```typescript
app.post("/users", schema, handler);
app.put("/users/:id", schema, handler);
app.patch("/users/:id", schema, handler);
```
