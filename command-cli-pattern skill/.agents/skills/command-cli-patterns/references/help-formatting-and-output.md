# Help Formatting and Terminal Styling

Techniques for customizing the automated `--help` output, group formatting, and ANSI color themes.

---

## 1. Customizing Help Information

```typescript
program
  .name("poe")
  .usage("[command] [options]")
  .addHelpText("beforeAll", "\x1b[1m\x1b[36m⚡ Poe AI Terminal Assistant v1.0.0\x1b[0m\n")
  .addHelpText("afterAll", `
\x1b[90mExamples:\x1b[0m
  $ poe ask "Explain quantum computing in 2 lines"
  $ poe ask --model claude-3-5-sonnet "Refactor this function"
  $ poe models list
`);
```

---

## 2. Help Option & Command Groups

Organize commands and options into visual groups:

```typescript
import { createCommand } from "commander";

const program = createCommand();

program
  .command("login")
  .helpGroup("AUTHENTICATION")
  .description("Log in with Poe API token");

program
  .command("logout")
  .helpGroup("AUTHENTICATION")
  .description("Remove stored credentials");

program
  .command("ask")
  .helpGroup("AI INFERENCE")
  .description("Query LLMs directly");
```

---

## 3. Formatting Width and Output Wrapping

Ensure help text formats nicely across different terminal window widths:

```typescript
program.configureHelp({
  sortSubcommands: true,
  sortOptions: true,
  subcommandTerm: (cmd) => `  \x1b[32m${cmd.name()}\x1b[0m`,
  optionTerm: (opt) => `  \x1b[33m${opt.flags}\x1b[0m`,
});
```
