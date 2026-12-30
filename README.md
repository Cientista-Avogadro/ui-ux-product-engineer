# UI/UX Product Engineer

Uma skill para Claude Code que ajuda a auditar e melhorar a qualidade visual,
experiência de utilização, acessibilidade e implementação frontend de projetos
existentes. Inclui cinco agentes especializados, referências práticas, templates
de auditoria e um instalador para Windows.

## O que inclui

- Skill `/ui-ux-overhaul`, com diagnóstico somente leitura e implementação após aprovação.
- Agentes para auditoria visual, sistemas de design, revisão frontend, UX e QA visual.
- Referências para acessibilidade, princípios de design, plataformas, pesquisa,
  shadcn/ui e microcopy.
- Templates para relatórios e registos de auditoria.
- Instalador PowerShell para Claude Code no Windows.

## Instalação

Segue as instruções em [README-INSTALACAO.md](README-INSTALACAO.md). A instalação
manual também é possível copiando a pasta da skill e os agentes para a configuração
pessoal do Claude Code.

Depois de instalar, abre uma nova sessão do Claude Code e executa:

```text
/ui-ux-overhaul
```

A skill começa por analisar e propor um plano. Não altera ficheiros até aprovares
explicitamente a implementação.

## Estrutura

- `skill/ui-ux-product-engineer/`: skill, referências e templates instalados.
- `agents/`: agentes especializados.
- `references/`: cópias de referência para consulta no repositório.
- `templates/`: templates de auditoria.
- `install.ps1`: instalador para Windows.

## Limites

A skill não substitui testes, revisão humana, pesquisa com utilizadores nem
aconselhamento jurídico. Confirma sempre as alterações e os resultados no teu projeto.

## Licença

Este projeto é disponibilizado sob a licença Apache 2.0. Consulta o ficheiro
[LICENSE](LICENSE) para os termos completos.
