# Custom Arguments and Parsing Reference

Patterns for argument typing, custom coercion, variadic parsing, and input validation.

---

## 1. Defining Arguments

Arguments are defined on commands or subcommands using `.argument()`:

```typescript
program
  .command("deploy")
  .argument("<environment>", "Target environment (e.g., prod, staging)") // Required
  .argument("[region]", "Cloud region", "us-east-1")                   // Optional with default
  .action((env: string, region: string) => {
    console.log(`Deploying to ${env} in region ${region}`);
  });
```

---

## 2. Custom Type Coercion & Parsers

Custom parsing functions transform strings into numbers, booleans, dates, or complex objects before reaching the `.action()` handler:

### Integer / Float Parser
```typescript
import { InvalidArgumentError, Option } from "commander";

function parsePositiveInt(value: string): number {
  const parsedValue = parseInt(value, 10);
  if (isNaN(parsedValue) || parsedValue <= 0) {
    throw new InvalidArgumentError("Must be a positive integer greater than 0.");
  }
  return parsedValue;
}

program
  .command("generate")
  .option("-n, --count <num>", "Number of generations", parsePositiveInt, 1);
```

### Comma-Separated Key-Value Pair Accumulator
```typescript
function parseKeyValue(value: string, previous: Record<string, string> = {}): Record<string, string> {
  const [key, val] = value.split("=");
  if (!key || val === undefined) {
    throw new InvalidArgumentError("Must be formatted as KEY=VALUE");
  }
  previous[key.trim()] = val.trim();
  return previous;
}

program
  .command("run")
  .option("-e, --env <keyvalue>", "Set environment variable (e.g. -e PORT=3000)", parseKeyValue, {});
// Usage: -e HOST=localhost -e PORT=8080 -> { HOST: "localhost", PORT: "8080" }
```

---

## 3. Variadic Arguments

When accepting arbitrary lists of files, prompts, or identifiers:

```typescript
program
  .command("bundle")
  .argument("<entryFile>", "Primary entrypoint")
  .argument("<extraFiles...>", "Additional bundle assets")
  .action((entry: string, extras: string[]) => {
    console.log("Entry:", entry);
    console.log("Extras array:", extras);
  });
```
