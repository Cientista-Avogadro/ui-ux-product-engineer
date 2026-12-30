# Guia de UX writing e microcopy

## Tom
Humano, profissional, direto, respeitoso e específico. Sem infantilização, exagero, culpa ou jargão técnico desnecessário.

## Regras
- Descrever a ação no botão: "Criar pedido", "Guardar alterações", "Enviar convite".
- Evitar "OK", "Confirmar" e "Submeter" quando é possível nomear a ação.
- Labels claros; placeholders são exemplos, não substitutos de labels.
- Mensagens de erro explicam o que aconteceu e o próximo passo possível.
- Mensagens de sucesso só aparecem quando a operação foi realmente concluída.
- Não prometer prazos, resultados ou capacidades não confirmadas.
- Preservar termos próprios do negócio e consistência linguística (PT-PT/PT-AO conforme o produto).

## Exemplos adaptáveis
| Evitar | Preferir quando verdadeiro |
|---|---|
| Erro na requisição | Não conseguimos guardar as alterações. Tente novamente. |
| Registro criado | Pedido guardado. |
| Submeter | Criar pedido |
| Nenhum resultado encontrado | Não encontrámos resultados com estes filtros. Ajuste a pesquisa. |
| Confirmar | Excluir produto / Enviar convite / Cancelar pedido |

## Estados
- Loading: indicar a ação em curso sem duplicar informação.
- Empty: explicar o que aparecerá e oferecer CTA apenas se a ação existir e estiver autorizada.
- Error: preservar dados inseridos e explicar recuperação.
- Success: confirmação curta e inequívoca.
- Disabled: quando necessário, explicar por que a ação está indisponível.

Não usar as frases de exemplo mecanicamente. Adaptar ao contexto e à operação real.
