# The `any` type as a Type Safety Backdoor in TypeScript

## Introduction
The whole idea of TypeScript is to provide better safety by implementing types. But once you start using `any`, you negate all that benefits, saying: "Ignore the rest of my code." This might be dangerous for obvious reasons.

## Body
Here's how:
```ts
let value: any = "Hello";
value.toFixed(); // ❌ Runtime error without warning from the compiler
With unknown type in TypeScript, you must perform validation prior to operation:

ts
let value: unknown = "Hello";
if (typeof value === "string") {
  console.log(value.toUpperCase()); // ✅ Safe
}
And the whole concept is called type narrowing, meaning that you narrow your usage of the value down to its actual type.

Conclusion
Use `any` type sparingly; always prefer `unknown` and type narrowing.