# Options and Flags Reference

Comprehensive patterns for handling flags, parameters, negated booleans, environment variables, and conflicts.

---

## 1. Option Syntax Cheat Sheet

| Pattern | Description | Example CLI input | Resulting Value |
| :--- | :--- | :--- | :--- |
| `-f, --force` | Simple Boolean Flag | `--force` | `{ force: true }` |
| `-m, --model <name>` | Required Value | `-m gpt-4o` | `{ model: "gpt-4o" }` |
| `-c, --config [file]` | Optional Value | `-c` or `-c path.json` | `{ config: true }` or `{ config: "path.json" }` |
| `--no-stream` | Negated Boolean Flag | `--no-stream` | `{ stream: false }` |
| `-t, --tags <items...>` | Variadic (Multiple) | `-t web ai node` | `{ tags: ["web", "ai", "node"] }` |

---

## 2. Negated Boolean Flags (`--no-*`)

When an option defaults to `true`, use `--no-<name>` to allow the user to toggle it off:

```typescript
program
  .option("-s, --stream", "Stream output in real time", true)
  .option("--no-stream", "Disable streaming output");

// Usage:
// cli ask "hello"           -> { stream: true }
// cli ask "hello" --no-stream -> { stream: false }
```

---

## 3. Environment Variable Fallbacks

You can bind CLI options directly to environment variables:

```typescript
import { Option } from "commander";

program.addOption(
  new Option("-k, --api-key <key>", "API key for authentication")
    .env("POE_API_KEY") // Automatically reads process.env.POE_API_KEY if flag omitted
);
```

---

## 4. Choice Constraints (Enums)

Restrict inputs to an allowed set of choices:

```typescript
import { Option } from "commander";

program.addOption(
  new Option("-f, --format <type>", "Output response format")
    .choices(["json", "text", "markdown", "yaml"])
    .default("text")
);
```

---

## 5. Option Conflicts & Implications

Prevent conflicting flags from being passed together:

```typescript
program
  .option("-q, --quiet", "Quiet output mode")
  .option("-v, --verbose", "Verbose diagnostic output")
  .conflicts("quiet", "verbose"); // Errors if both -q and -v are passed

program
  .option("--json", "Format output as JSON")
  .implies({ stream: false }); // Passing --json automatically forces stream to false
```
