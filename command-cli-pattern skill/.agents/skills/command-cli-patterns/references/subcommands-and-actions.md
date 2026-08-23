# Subcommands and Actions Architecture

Guide to building scalable, modular subcommands, command aliases, and argument hierarchies.

---

## 1. Modular Subcommand Pattern

Separate every command into its own file with a typed interface:

```text
src/commands/
├── ask.ts
├── auth.ts
├── config.ts
└── models.ts
```

### Subcommand Implementation (`src/commands/models.ts`)
```typescript
import { Command } from "commander";

export function registerModelsCommand(program: Command): void {
  const models = program
    .command("models")
    .description("List and inspect available AI models");

  // Subcommand 1: `mycli models list`
  models
    .command("list")
    .description("Display all available models")
    .option("--raw", "Output raw JSON payload")
    .action(async (opts) => {
      // List models logic
    });

  // Subcommand 2: `mycli models inspect <modelId>`
  models
    .command("inspect")
    .alias("get")
    .description("Inspect specific model parameters and token limits")
    .argument("<modelId>", "Target model identifier (e.g. gpt-4o, claude-3-5-sonnet)")
    .action(async (modelId: string) => {
      // Inspect model logic
    });
}
```

---

## 2. Command Aliases & Hidden Commands

```typescript
program
  .command("authenticate")
  .alias("login") // Allows `mycli login` as a shortcut
  .alias("auth")
  .description("Authenticate your CLI with API token")
  .action(async () => {
    // Auth flow
  });

program
  .command("telemetry-flush", { hidden: true }) // Not shown in --help menu
  .action(async () => {
    // Internal background cleanup
  });
```

---

## 3. Pre-Action and Post-Action Hooks

Hooks run before or after the command's action handler:

```typescript
program
  .hook("preAction", (thisCommand, actionCommand) => {
    console.log(`Starting execution for: ${actionCommand.name()}`);
  })
  .hook("postAction", (thisCommand, actionCommand) => {
    console.log(`Completed execution for: ${actionCommand.name()}`);
  });
```

### Pre-Subcommand Hook
Useful for validating authentication or configuration before any subcommand runs:

```typescript
program.hook("preSubcommand", (thisCommand, subcommand) => {
  if (subcommand.name() !== "login" && subcommand.name() !== "help") {
    // Verify auth token exists
  }
});
```
