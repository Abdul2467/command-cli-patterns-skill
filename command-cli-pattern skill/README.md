# ⚙️ Commander CLI Patterns (`command-cli-patterns`)

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue)](https://www.typescriptlang.org)
[![Commander](https://img.shields.io/badge/Commander.js-v12.x-green)](https://github.com/tj/commander.js)
[![Multi-Agent](https://img.shields.io/badge/Multi--Agent-Antigravity%20%7C%20Claude%20%7C%20Cursor%20%7C%20Kilo-blue)](https://github.com)

A comprehensive, production-grade AI Agent Skill for **Commander.js** — the battle-tested, standard CLI framework for Node.js, Bun, and TypeScript.

Teaches AI coding assistants how to architect, modularize, and build robust Command Line Interfaces with subcommands, typed flags, custom argument parsers, automated help formatting, lifecycle hooks, and safe async execution.

---

## ⚡ Key Capabilities Taught to AI Agents

- 🏗️ **Modular Subcommand Architecture**: Clean separation of commands into isolated factory modules.
- 🎛️ **Advanced Option & Argument Parsing**: Type coercion, comma-separated accumulators, enums, and negative `--no-*` toggles.
- 🪝 **Lifecycle Execution Hooks**: Pre/post action validation, debug telemetry, and auth gates.
- 🎨 **Terminal Help & Color Formatting**: Custom help text banners, command groups, and colorized stderr error boundaries.
- 🛑 **Graceful Process Termination**: Proper handling of `SIGINT` (`Ctrl+C`), exit codes (`0`, `1`, `2`, `130`), and override handlers.
- 📦 **Git-Style Binary Dispatch**: Modular sub-binary resolution (`mycli-install.exe`).

---

## 📥 Installation

Install this skill into your project or master skill folder using `npx skills`:

```bash
npx skills add Abdul2467/command-cli-patterns
```

Or clone directly into your agent skills root:

```bash
git clone https://github.com/Abdul2467/command-cli-patterns.git .agents/skills/command-cli-patterns
```

---

## 🤖 Supported Agent Ecosystems

| Agent | Config Path |
| :--- | :--- |
| **Antigravity / Gemini** | `.agents/skills/command-cli-patterns/SKILL.md` |
| **Claude Code** | `.claude/skills/command-cli-patterns/SKILL.md` + `.agents/skills/command-cli-patterns/agents/claude.yml` |
| **Cursor AI** | `.cursor/skills/command-cli-patterns/SKILL.md` |
| **Kilo Code** | `.kilo/skills/command-cli-patterns/SKILL.md` + `.agents/skills/command-cli-patterns/agents/kilo.yml` |
| **OpenRouter** | `.agents/skills/command-cli-patterns/agents/openrouter.yml` + `.agents/skills/command-cli-patterns/agents/openai.yml` |

---

## 📁 Package Structure

```text
command-cli-pattern skill/
├── .agents/
│   └── skills/
│       └── command-cli-patterns/
│           ├── SKILL.md                          # Master AI skill instructions
│           ├── agents/                           # Multi-agent manifests
│           │   ├── openai.yml
│           │   ├── claude.yml
│           │   ├── kilo.yml
│           │   └── openrouter.yml
│           └── references/                       # Deep technical reference sheets
│               ├── core-program-setup.md         # Program setup, outputs & error handling
│               ├── options-and-flags.md          # Flags, env vars, defaults & conflicts
│               ├── subcommands-and-actions.md    # Modular factories, subcommands & hooks
│               ├── custom-arguments-and-parsing.md # Argument parsers & accumulators
│               ├── help-formatting-and-output.md # Custom help text & ANSI themes
│               └── git-style-executables.md      # Standalone sub-binary dispatch
├── .claude/                                      # Claude Code compatibility mirror
├── .cursor/                                      # Cursor AI compatibility mirror
├── .kilo/                                        # Kilo Code compatibility mirror
├── skills-lock.json                              # Skill package lockfile
├── LICENSE                                       # MIT License
└── README.md                                     # Documentation
```

---

## 📄 License

MIT License. Free for personal, commercial, and open-source use.
