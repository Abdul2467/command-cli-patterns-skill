# Core Program Setup & Configuration

This guide details best practices for structuring the root `Command` instance in TypeScript and Bun.

---

## 1. Minimal Safe Root Configuration

```typescript
import { Command } from "commander";

export function createProgram(): Command {
  const program = new Command();

  program
    .name("poe")
    .description("High-performance Terminal AI Assistant")
    .version("1.0.0", "-v, --version", "Display installed CLI version")
    .helpOption("-h, --help", "Display help documentation")
    .showHelpAfterError("(use --help for available commands and options)")
    .showSuggestionAfterError(true) // Automatically suggests corrections for typos
    .configureOutput({
      // Colorize errors to stderr
      writeErr: (str) => process.stderr.write(`\x1b[31m${str}\x1b[0m`),
      // Standard output
      writeOut: (str) => process.stdout.write(str),
      getErrHelpWidth: () => Math.min(process.stdout.columns || 80, 100),
      getOutHelpWidth: () => Math.min(process.stdout.columns || 80, 100),
    });

  return program;
}
```

---

## 2. Parsing Arguments & Execution Modes

### Async vs Sync Parsing
Always use `parseAsync()` in modern Node/Bun CLIs because action handlers, API requests, and keychain access are asynchronous.

```typescript
// Synchronous (Not recommended for async CLIs)
// program.parse(process.argv);

// Asynchronous (Standard for AI / Network CLIs)
await program.parseAsync(process.argv);
```

### Parsing Custom Array (e.g. For Unit Tests)
```typescript
// Test runner or sub-invocations
await program.parseAsync(["ask", "What is quantum computing?", "-m", "claude-3-5-sonnet"], { from: "user" });
```

---

## 3. Custom Exit Handling for Tests & Embedded Environments

By default, Commander calls `process.exit()` when `--help` or an invalid option is passed. In test runners or embedded CLI environments, override this behavior:

```typescript
program.exitOverride((err) => {
  if (err.code === "commander.helpDisplayed" || err.code === "commander.version") {
    // Normal exit requested
    return;
  }
  // Rethrow or handle custom error
  throw err;
});
```

---

## 4. Default Command Fallback

If the user types `mycli "my prompt"` without typing a subcommand name like `ask`, you can define a default command:

```typescript
program
  .command("ask", { isDefault: true })
  .description("Default query command")
  .argument("<prompt...>", "Prompt string")
  .action(async (promptParts) => {
    console.log("Processing query:", promptParts.join(" "));
  });
```
