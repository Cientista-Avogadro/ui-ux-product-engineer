# Princípios de design de produto

## Princípio central
A interface deve tornar as tarefas compreensíveis, eficientes e confiáveis. Não aplicar tendências visuais como decoração.

## Hierarquia
- Uma ação primária clara por contexto; ações secundárias menos proeminentes.
- Títulos descrevem o conteúdo ou tarefa, não slogans.
- Agrupar informação por relação e fluxo de trabalho.
- Usar espaço, alinhamento e tipografia antes de adicionar containers.

## Densidade
- Ajustar densidade ao trabalho: tabelas e back-office precisam de escaneabilidade.
- Reduzir padding excessivo sem tornar alvos de interação pequenos.
- Alinhar números e valores com `tabular-nums` quando melhora comparação.
- Não esconder informação essencial em hover.

## Superfícies
- Cards apenas quando criam agrupamento semântico ou interação.
- Evitar cards dentro de cards sem necessidade.
- Usar bordas/divisórias discretas para separar regiões relacionadas.
- Sombras, gradientes, blur e animação exigem propósito funcional ou de marca.

## Cor e tipografia
- Começar pelos tokens existentes e pela identidade do produto.
- Reservar cor de destaque para ações/seleção e cores semânticas para estados.
- Garantir contraste; muted não pode significar ilegível.
- Definir escala tipográfica consistente e limitar variações.

## Consistência
- Reutilizar padrões existentes quando adequados.
- Criar exceções justificadas, não variantes ad hoc por página.
- Não copiar visualmente Linear/Stripe/Vercel; aprender com clareza, disciplina e acabamento.

## Evidência
Uma recomendação deve ligar problema observado → impacto → alteração proposta → forma de validação.
