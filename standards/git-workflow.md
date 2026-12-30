# Git workflow

Estas regras são universais. Deteta e respeita as convenções do repositório, sem alterar a identidade Git configurada pelo utilizador.

## Commits
- Não cries commits sem pedido explícito do utilizador.
- Nunca adiciones trailers `Co-authored-by` a commits.
- Nunca atribuas coautoria a Claude, Copilot, ChatGPT ou qualquer ferramenta de IA.
- Preserva a identidade Git configurada pelo utilizador. Não alteres `user.name`, `user.email` nem a identidade de autor ou committer.
- Antes de finalizar um commit, inspeciona a mensagem completa e remove qualquer trailer `Co-authored-by` ou crédito de IA. Confirma também que templates ou automações não os acrescentam.

## Pull Requests
- Não abras nem alteres PRs sem pedido ou autorização explícita do utilizador.
- Não incluas assinaturas, créditos ou atribuição a ferramentas de IA no título ou na descrição do PR.
- Segue o idioma e o formato de PR adotados pelo repositório, mantendo esta regra de atribuição.
