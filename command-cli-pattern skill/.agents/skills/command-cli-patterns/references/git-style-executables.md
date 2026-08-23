# Standalone Git-Style Executables

Architecture for building Git-style modular binaries (e.g. `git commit` executing `git-commit.exe`).

---

## 1. How Git-Style Subcommands Work

When you provide a description as the second argument to `.command()` without chaining `.action()`, Commander will look for a separate executable in the filesystem:

```typescript
// main program entry: `src/index.ts`
import { program } from "commander";

program
  .version("1.0.0")
  .command("install [name]", "Install an AI skill or package")
  .command("list", "List installed skills", { isDefault: true })
  .command("publish", "Publish custom skill to public registry")
  .parse(process.argv);
```

When the user runs:
`mycli install react`

Commander searches the filesystem for:
1. `mycli-install` (or `mycli-install.js`, `mycli-install.ts`, `mycli-install.exe` on Windows)
2. Located in the same directory as the main executable, or inside directories on system `PATH`.

---

## 2. Executable Subcommand File (`src/mycli-install.ts`)

```typescript
#!/usr/bin/env bun
import { Command } from "commander";

const program = new Command();

program
  .description("Sub-executable for package installation")
  .argument("<pkg>", "Package name")
  .option("-g, --global", "Install globally")
  .action(async (pkg, opts) => {
    console.log(`Installing ${pkg} (global: ${!!opts.global})...`);
  });

program.parse(process.argv);
```

---

## 3. Single-Binary Bun Compilation Compatibility

When bundling with Bun (`bun build --compile --outfile mycli.exe`), compile all subcommands into a single executable using regular action handlers rather than external subprocess binaries for maximum portability across Windows, Linux, and macOS.
