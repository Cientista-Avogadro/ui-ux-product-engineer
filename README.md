# UI/UX Product Engineer

English | [Português](README.pt.md) | [Français](README.fr.md) | [简体中文](README.zh-CN.md)

A Claude Code skill that helps audit and improve the visual quality, user experience,
accessibility and frontend implementation of existing projects. It replies in the
language you write in.

## What is included

- The `/ui-ux-product-engineer` skill: read-only diagnosis first, implementation only after you approve.
- Browser inspection when the app runs, and a verification level on every finding.
- Five agents for visual audit, design systems, UX review, frontend refactoring and visual QA.
- References for accessibility, design principles, platforms, research, shadcn/ui and microcopy.
- Audit report templates.
- `evals/`: a page with known defects to measure the skill.

## Installation

### With npx

Requires Node.js 18 or later. Installs the skill and the five agents on Windows, macOS and Linux:

```sh
npx ui-ux-product-engineer install
```

The installer does not replace existing files. To update an installation, back up any local
changes and run:

```sh
npx ui-ux-product-engineer install --force
```

`--force` replaces this skill's folder and the agents with the same names. Other agents are kept.

### Windows, from a clone

```powershell
git clone https://github.com/Cientista-Avogadro/ui-ux-product-engineer
cd ui-ux-product-engineer
Set-ExecutionPolicy -Scope Process Bypass
.\install.ps1
```

Use `.\install.ps1 -Force` to replace an existing installation.

### Manual

Copy `skill/ui-ux-product-engineer/` to `~/.claude/skills/` and the files in `agents/` to `~/.claude/agents/`.

`npx skills add` installs the skill only, not the agents.

## Usage

Restart Claude Code, open the project you want to audit and run:

```text
/ui-ux-product-engineer
```

The skill analyses the project and proposes a plan. It does not change files until you approve.

## Upgrading from 1.x

Since 2.0 the agents have the `uxpe-` prefix. The installer does not delete the old ones. If you
only used them for this skill, remove `design-system-specialist.md`, `frontend-refactor.md`,
`ui-auditor.md`, `ux-reviewer.md` and `visual-qa.md` from `~/.claude/agents`. Git rules are no
longer applied; they are available in `skill/ui-ux-product-engineer/optional/`.

## Limits

The skill does not replace tests, human review, user research or legal advice. Always confirm
the changes and results in your project.

## License

Apache 2.0. See [LICENSE](LICENSE).
