# UI/UX Product Engineer

[English](README.md) | Português | [Français](README.fr.md) | [简体中文](README.zh-CN.md)

Uma skill para Claude Code que ajuda a auditar e melhorar a qualidade visual,
experiência de utilização, acessibilidade e implementação frontend de projetos
existentes. Inclui cinco agentes especializados, referências práticas, templates
de auditoria e instruções de instalação para Windows, macOS e Linux.

## O que inclui

- Skill `/ui-ux-product-engineer`, com diagnóstico somente leitura e implementação após aprovação.
- Agentes para auditoria visual, sistemas de design, revisão frontend, UX e QA visual.
- Referências para acessibilidade, princípios de design, plataformas, pesquisa,
  shadcn/ui e microcopy.
- Templates para relatórios e registos de auditoria.
- Instalador PowerShell para Windows e instruções de instalação manual para macOS e Linux.

## Instalação

Obtém o projeto clonando o repositório ou descarregando e extraindo o ZIP:

```text
https://github.com/Cientista-Avogadro/ui-ux-product-engineer
```

### Instalação completa com npx

Requer Node.js 18 ou superior. Este comando instala a skill e os cinco agentes
personalizados do Claude Code em Windows, macOS e Linux:

```sh
npx ui-ux-product-engineer install
```

O instalador não substitui ficheiros existentes. Para atualizar uma instalação,
faz backup de quaisquer alterações locais e executa:

```sh
npx ui-ux-product-engineer install --force
```

`--force` substitui a pasta desta skill e os agentes com os mesmos nomes, sem remover
outros agentes. O comando `npx skills add` instala apenas a skill, não os agentes
personalizados deste repositório.

### Windows

1. Abre o PowerShell na pasta extraída.
2. Executa:

```powershell
Set-ExecutionPolicy -Scope Process Bypass
.\install.ps1
```

O instalador copia a skill para `$HOME\.claude\skills\ui-ux-product-engineer` e os
agentes para `$HOME\.claude\agents`.

Se já existir uma instalação e quiseres substituí-la, faz backup primeiro e executa:

```powershell
.\install.ps1 -Force
```

A opção `-Force` substitui a pasta desta skill e os agentes com os mesmos nomes.
Não a uses se tiveres alterações locais que queiras preservar.

### macOS e Linux

Abre um terminal na pasta do projeto e copia a skill e os agentes para a configuração
pessoal do Claude Code:

```sh
mkdir -p "$HOME/.claude/skills" "$HOME/.claude/agents"
cp -R skill/ui-ux-product-engineer "$HOME/.claude/skills/"
cp agents/*.md "$HOME/.claude/agents/"
```

Se já tiveres uma instalação, faz backup dos ficheiros que serão substituídos antes
de copiar.

### Instalação manual no Windows

Copia:

- `skill/ui-ux-product-engineer/` para `$HOME\.claude\skills\ui-ux-product-engineer\`
- Os ficheiros `.md` de `agents/` para `$HOME\.claude\agents\`

No Windows, `$HOME` corresponde normalmente a `C:\Users\<utilizador>`.

## Utilização

Depois de instalar, reinicia o Claude Code ou abre uma nova sessão, entra na pasta do
projeto que queres auditar e executa:

```text
/ui-ux-product-engineer
```

A skill começa por analisar e propor um plano. Não altera ficheiros até aprovares
explicitamente a implementação.

## Estrutura

- `skill/ui-ux-product-engineer/`: skill, referências, padrões e templates instalados.
- `agents/`: agentes especializados.
- `evals/`: página com defeitos conhecidos para medir a Skill.
- `install.ps1`: instalador para Windows.
- `bin/cli.js`: instalador multiplataforma para npx.

## Atualizar desde a versão 1.x

Na versão 2.0 os agentes passaram a ter o prefixo `uxpe-`. O instalador não apaga os antigos. Se só os usavas por causa desta Skill, remove de `~/.claude/agents` os ficheiros `design-system-specialist.md`, `frontend-refactor.md`, `ui-auditor.md`, `ux-reviewer.md` e `visual-qa.md`. As regras de Git deixaram de ser aplicadas e estão em `skill/ui-ux-product-engineer/optional/`.

## Limites

A skill não substitui testes, revisão humana, pesquisa com utilizadores nem
aconselhamento jurídico. Confirma sempre as alterações e os resultados no teu projeto.

## Licença

Este projeto é disponibilizado sob a licença Apache 2.0. Consulta o ficheiro
[LICENSE](LICENSE) para os termos completos.
