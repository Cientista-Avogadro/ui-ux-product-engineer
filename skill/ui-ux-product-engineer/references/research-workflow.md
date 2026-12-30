# Protocolo de pesquisa dos agentes

## Objetivo
Antes de propor alterações visuais ou técnicas, identificar o tipo de produto, a plataforma, a stack e as convenções já adotadas. A pesquisa deve apoiar decisões concretas, não gerar uma coleção de links sem aplicação prática.

## 1. Identificar o contexto do projeto
Inspecionar, sem modificar:
- README, documentação e estrutura de pastas;
- manifests e lockfiles (`package.json`, `pnpm-lock.yaml`, `yarn.lock`, `Podfile`, `pubspec.yaml`, Gradle, `Cargo.toml`, etc.);
- framework, versão, sistema de navegação e biblioteca de componentes;
- tokens, tema, tipografia, ícones e padrões já existentes;
- alvos suportados, breakpoints, tamanhos de ecrã e requisitos de acessibilidade.

Classificar o alvo como um ou mais:
- Web responsiva / PWA;
- iOS;
- Android;
- Mobile multiplataforma;
- Desktop Windows / macOS / Linux;
- TV, wearable, kiosk ou outro ambiente especializado.

Se houver mais de um alvo, avaliar cada um separadamente. Não presumir que uma única solução serve todos.

## 2. Selecionar fontes
Consultar `references/source-catalog.md` e `references/platform-guides.md`.
Selecionar primeiro:
1. documentação oficial da plataforma;
2. documentação oficial da framework e da biblioteca de UI instalada;
3. padrões oficiais de acessibilidade;
4. design systems consolidados para padrões de interação;
5. fontes secundárias reconhecidas apenas para complementar.

Não é necessário consultar todas as fontes. Selecionar apenas as relevantes à decisão em análise.

## 3. Pesquisar por problema
Exemplos:
- Navegação Web: padrões de navegação, teclado, foco, semântica e responsividade.
- Formulários: labels, validação, mensagens de erro, autocomplete, teclado e prevenção de perda de dados.
- Mobile: safe areas, gestos, touch targets, teclado virtual, navegação nativa, permissões e estados offline.
- Desktop: atalhos, menus, redimensionamento, densidade, foco, acessibilidade e convenções do sistema operativo.
- Dados: tabelas, filtros, paginação, gráficos, estados vazios e feedback.
- Acessibilidade: WCAG, contraste, foco, leitores de ecrã, movimento reduzido e navegação por teclado.
- Performance: métricas e ferramentas adequadas ao ambiente, sem otimizações especulativas.

## 4. Aplicar com critério
Para cada recomendação importante, documentar:
- problema observado;
- recomendação;
- fonte e link;
- motivo de adequação à plataforma;
- impacto esperado;
- risco ou trade-off;
- forma de validar.

Não implementar um padrão só porque aparece numa galeria ou num site de inspiração. Adaptar ao produto, utilizadores, contexto e sistema existente.

## 5. Restrições
- A pesquisa não autoriza alterações ao código.
- Na fase de auditoria, permanecer read-only.
- Não instalar dependências nem trocar a stack sem aprovação.
- Não substituir componentes existentes sem verificar a API e a versão instalada.
- Não forçar shadcn/ui em projetos que não usam React ou para os quais não seja adequado.
- Preservar semântica HTML nativa; usar componentes de biblioteca quando oferecem comportamento e acessibilidade adequados.
- Se não houver acesso à Web, usar documentação local instalada e declarar essa limitação.

## 6. Evidência no relatório
Adicionar uma secção `Referências consultadas` ao relatório:
| Fonte | Plataforma/tema | Decisão apoiada |
|---|---|---|
| URL oficial | Web/Mobile/Desktop/A11y | resumo curto |

Distinguir claramente requisitos normativos, recomendações oficiais e inspiração visual.
