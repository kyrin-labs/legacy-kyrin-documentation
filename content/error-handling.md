# Error Handling

Define custom error handlers to handle all errors in your app.

## Basic Usage

```typescript
const app = new Kyrin({
  onError: (err, c) => {
    console.error(err);
    return c.json({ error: err.message }, 500);
  }
});
```

## Advanced Example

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

If you don't define `onError`:
- **Development mode**: Shows error details with stack trace
- **Production mode**: Shows "Internal Server Error" only
