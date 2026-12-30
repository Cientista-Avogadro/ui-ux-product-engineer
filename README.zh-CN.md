# UI/UX Product Engineer

[English](README.md) | [Português](README.pt.md) | [Français](README.fr.md) | 简体中文

一个 Claude Code 技能（skill），用于审查并改进现有项目的视觉质量、用户体验、无障碍访问和前端实现。
它会使用您提问时所用的语言回复。技能本身的指令以英文编写。

## 包含内容

- `/ui-ux-product-engineer` 技能：先做只读诊断，经您批准后才进行实现。
- 应用可运行时在浏览器中检查，并为每个问题标注验证级别。
- 五个智能体（agent）：视觉审查、设计系统、用户体验评审、前端重构和视觉质量保证。
- 关于无障碍、设计原则、各平台、调研、shadcn/ui 和界面文案的参考资料。
- 审查报告模板。
- `evals/`：一个带有已知缺陷的页面，用于评估该技能。

## 安装

### 使用 npx

需要 Node.js 18 或更高版本。在 Windows、macOS 和 Linux 上安装技能和五个智能体：

```sh
npx ui-ux-product-engineer install
```

安装程序不会覆盖已有文件。如需更新，请先备份本地修改，然后运行：

```sh
npx ui-ux-product-engineer install --force
```

`--force` 会替换本技能的文件夹以及同名的智能体，其他智能体会保留。

### Windows（从克隆的仓库安装）

```powershell
git clone https://github.com/Cientista-Avogadro/ui-ux-product-engineer
cd ui-ux-product-engineer
Set-ExecutionPolicy -Scope Process Bypass
.\install.ps1
```

使用 `.\install.ps1 -Force` 覆盖已有的安装。

### 手动安装

将 `skill/ui-ux-product-engineer/` 复制到 `~/.claude/skills/`，将 `agents/` 中的文件复制到 `~/.claude/agents/`。

`npx skills add` 只安装技能，不安装智能体。

## 使用方法

重启 Claude Code，打开要审查的项目并运行：

```text
/ui-ux-product-engineer
```

技能会先分析项目并提出计划。在您批准之前不会修改任何文件。

## 从 1.x 版本升级

从 2.0 版本起，智能体名称带有 `uxpe-` 前缀。安装程序不会删除旧文件。如果您只为本技能使用过它们，
请从 `~/.claude/agents` 中删除 `design-system-specialist.md`、`frontend-refactor.md`、
`ui-auditor.md`、`ux-reviewer.md` 和 `visual-qa.md`。Git 规则不再默认生效，
可在 `skill/ui-ux-product-engineer/optional/` 中找到。

## 局限

本技能不能替代测试、人工评审、用户研究或法律咨询。请始终在您的项目中确认修改内容和结果。

## 许可证

Apache 2.0。参见 [LICENSE](LICENSE)。
