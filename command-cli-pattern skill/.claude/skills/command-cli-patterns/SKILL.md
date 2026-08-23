---
name: command-cli-patterns
description: Master production-grade Command Line Interface (CLI) architecture using Commander.js in TypeScript, Bun, and Node.js. Includes typed options, subcommands, custom arg parsers, git-style executables, lifecycle hooks, help styling, and async error boundaries.
license: MIT
metadata:
  author: Abdul2467
  version: 1.0.0
  category: Developer Tooling / CLI
---

# Command CLI Patterns (`command-cli-patterns`)

Master instruction framework for AI Agents to architect, scaffold, and implement high-performance, rock-solid Command Line Interfaces (CLIs) in TypeScript, Bun, and Node.js using Commander.js.

---

## 🎯 When to Use This Skill
Activate this skill whenever you need to:
- Build standalone terminal binaries or CLI tools (e.g., `poe.exe`, dev tooling, automated pipelines).
- Implement subcommands, nested commands, and action dispatchers.
- Handle CLI arguments, required/optional flags, variadic inputs, environment variable fallbacks, and typed option parsing.
- Structure lifecycle hooks (`preAction`, `postAction`, `preSubcommand`).
- Format terminal help outputs, customize error rendering, or handle graceful exits (`SIGINT` / `Ctrl+C`).
- Dispatch Git-style standalone executables (`mycli-subcommand`).

---

## 🏗️ 1. The Core Architecture Pattern

Always structure production CLI tools with modular separation of concerns:

```text
my-cli/
├── bin/
│   └── run.ts                  # Executable entrypoint (hashbang #!/usr/bin/env bun/node)
├── src/
│   ├── cli.ts                  # Program root builder & global hooks
│   ├── commands/               # Modular subcommand factories
│   │   ├── ask.command.ts
│   │   ├── auth.command.ts
│   │   └── config.command.ts
│   ├── utils/
│   │   ├── errors.ts           # Standardized exit codes & error boundaries
│   │   └── logger.ts           # Formatted stderr/stdout logging
│   └── index.ts                # Programmatic API export (if library)
├── package.json
└── tsconfig.json
```

### Entrypoint (`bin/run.ts`)
```typescript
#!/usr/bin/env bun
import { createProgram } from "../src/cli.js";

const program = createProgram();

try {
  await program.parseAsync(process.argv);
} catch (error: any) {
  if (error.code === "commander.helpDisplayed" || error.code === "commander.version") {
    process.exit(0);
  }
  process.stderr.write(`\x1b[31m[ERROR]\x1b[0m ${error?.message || error}\n`);
  process.exit(1);
}
```

---

## ⚙️ 2. Subcommands & Action Factories

Never dump all command logic in one massive file. Build each command as an isolated factory:

```typescript
import { Command, Option } from "commander";

interface AskOptions {
  model: string;
  temperature: number;
  stream: boolean;
  apiKey?: string;
  tags?: string[];
}

export function createAskCommand(): Command {
  const cmd = new Command("ask");

  cmd
    .description("Query AI models directly from your terminal")
    .argument("<prompt...>", "Prompt string or query terms")
    .option("-m, --model <modelName>", "Target LLM model", "gpt-4o")
    .option("-s, --stream", "Stream response in real-time", true)
    .option("--no-stream", "Disable real-time streaming")
    .addOption(
      new Option("-t, --temperature <val>", "Sampling temperature (0.0 - 2.0)")
        .argParser((val) => {
          const num = parseFloat(val);
          if (isNaN(num) || num < 0 || num > 2) {
            throw new Error("Temperature must be a valid float between 0.0 and 2.0");
          }
          return num;
        })
        .default(0.7)
    )
    .addOption(
      new Option("--tags <items...>", "Optional category tags (comma or space separated)")
        .argParser((val, prev: string[] = []) => prev.concat(val.split(",")))
    )
    .action(async (promptParts: string[], options: AskOptions) => {
      const fullPrompt = promptParts.join(" ");
      // Execution logic here
    });

  return cmd;
}
```

---

## 🪝 3. Lifecycle Hooks & Global State

Use `hook()` for pre-flight auth checks, debug logging, or analytics:

```typescript
program
  .option("-d, --debug", "Enable verbose diagnostic logging", false)
  .hook("preAction", (thisCommand, actionCommand) => {
    const opts = thisCommand.opts();
    if (opts.debug) {
      process.env.DEBUG = "1";
      console.log(`\x1b[90m[DEBUG] Running command: ${actionCommand.name()}\x1b[0m`);
    }
  })
  .hook("postAction", (thisCommand, actionCommand) => {
    // Teardown / cleanup telemetry
  });
```

---

## 🛑 4. Graceful Interruption & Exit Code Standards

Always implement clean process termination listeners:

| Exit Code | Standard Meaning |
| :--- | :--- |
| `0` | Success |
| `1` | General runtime / API error |
| `2` | Misuse of shell command (invalid flag/type) |
| `130` | Terminated by user (`SIGINT` / `Ctrl+C`) |

```typescript
process.on("SIGINT", () => {
  process.stderr.write("\n\x1b[33mCommand cancelled by user.\x1b[0m\n");
  process.exit(130);
});
```

---

## 📚 5. Deep Technical Reference Sheets
For detailed implementations, refer to the included guides:
- [Core Program Setup](references/core-program-setup.md)
- [Options and Flags](references/options-and-flags.md)
- [Subcommands and Actions](references/subcommands-and-actions.md)
- [Custom Arguments & Parsing](references/custom-arguments-and-parsing.md)
- [Help Formatting & Output Styling](references/help-formatting-and-output.md)
- [Standalone Git-Style Binaries](references/git-style-executables.md)
