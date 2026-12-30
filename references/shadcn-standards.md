# Padrões de componentes e shadcn/ui

## Antes de usar
1. Inspecionar `components/ui`, aliases, configuração do CLI e dependências instaladas.
2. Confirmar API e versão do componente no próprio código do projeto.
3. Reutilizar componentes existentes e variantes suportadas.
4. Se faltar um componente, propor o comando `npx shadcn@latest add <component>` e aguardar aprovação antes de instalar.

## Princípios
- shadcn/ui é uma base de componentes copiáveis e customizáveis, não uma garantia automática de bom design.
- Usar `variant` e `size` existentes antes de adicionar classes específicas.
- Classes `className` são apropriadas para composição/layout e ajustes pontuais; evitar sobrescrever sistematicamente a API do componente.
- Não substituir elementos semânticos estruturais (`main`, `nav`, `section`, `form`, `label`) por componentes de UI.
- Preferir Button, Input, Textarea, Select, Checkbox, RadioGroup, Switch, Dialog, AlertDialog, Sheet, DropdownMenu, Popover, Tooltip, Badge, Table, Tabs, Skeleton, Alert e Separator quando disponíveis e adequados.
- Verificar foco, teclado, nomes acessíveis, estados disabled e mensagens de validação.
- Não misturar bibliotecas de ícones sem razão; respeitar a biblioteca já adotada.

## Cuidado
- A API pode variar entre versões e configurações. Nunca inventar imports, props ou nomes de componentes.
- Não executar instalação de pacotes ou CLI sem autorização.
- Não converter todas as tags HTML em componentes shadcn: HTML semântico continua correto para estrutura e conteúdo.
