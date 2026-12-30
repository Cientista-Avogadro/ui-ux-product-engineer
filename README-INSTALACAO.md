# UI/UX Product Engineer — Instalação pessoal

Esta distribuição instala uma Skill e cinco subagentes na configuração pessoal do Claude Code, disponíveis nos teus projetos.

## Conteúdo
- Skill `/ui-ux-overhaul`
- `ui-auditor`
- `design-system-specialist`
- `frontend-refactor`
- `ux-reviewer`
- `visual-qa`
- Referências de design, shadcn/ui, microcopy e acessibilidade
- Templates de auditoria e registo

## Instalar no Windows (PowerShell)

1. Extrai o ZIP para uma pasta local.
2. Abre PowerShell nessa pasta.
3. Executa:

```powershell
Set-ExecutionPolicy -Scope Process Bypass
.\install.ps1
```

O instalador copia para:
- `$HOME\.claude\skills\ui-ux-product-engineer`
- `$HOME\.claude\agents\`

Se já existir uma instalação e quiseres substituí-la, faz backup primeiro e executa:

```powershell
.\install.ps1 -Force
```

A opção `-Force` substitui a pasta desta Skill e os ficheiros dos agentes com os mesmos nomes. Não a uses se tiveres alterações locais que queiras preservar.

## Instalação manual

Copia:
- `skill/ui-ux-product-engineer/` para `~/.claude/skills/ui-ux-product-engineer/`
- Os ficheiros de `agents/` para `~/.claude/agents/`

No Windows, `~` corresponde normalmente a `C:\\Users\\<utilizador>`.

## Utilização

1. Reinicia o Claude Code ou abre uma nova sessão.
2. Entra na pasta do projeto que queres auditar.
3. Executa:

```text
/ui-ux-overhaul
```

A skill começa em modo somente leitura: analisa o projeto, apresenta evidências e propõe um plano. Só implementa depois de aprovares explicitamente.

## Segurança e limites

- A skill não instala componentes nem dependências automaticamente.
- O agente de refatoração só deve ser chamado depois da aprovação do âmbito.
- A validação visual depende da disponibilidade de browser/ferramentas no ambiente.
- Revê sempre o diff antes de aceitar alterações.

## Biblioteca de referências incluída

O pacote inclui um catálogo de fontes oficiais e um protocolo para os agentes pesquisarem
referências conforme o projeto:
- `references/source-catalog.md` — documentação Web, Mobile, Desktop, UX, acessibilidade,
  design systems, motion, testes e desempenho.
- `references/platform-guides.md` — critérios específicos para Web/PWA, iOS, Android,
  multiplataforma, Desktop e ambientes especializados.
- `references/research-workflow.md` — como selecionar fontes, validar versões e registar
  a evidência no relatório.

Os agentes devem consultar apenas as fontes relevantes para a stack detetada. A lista
não é um conjunto de regras para copiar cegamente: as referências servem para fundamentar
decisões, respeitando a plataforma, o produto e as versões instaladas.
