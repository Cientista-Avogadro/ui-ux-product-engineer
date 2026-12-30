# Component and shadcn/ui patterns

## Before using
1. Inspect `components/ui`, aliases, CLI configuration and installed dependencies.
2. Confirm the component API and version in the project's own code.
3. Reuse existing components and supported variants.
4. If a component is missing, propose `npx shadcn@latest add <component>` and wait for approval before installing.

## Principles
- shadcn/ui is a base of copyable, customisable components, not an automatic guarantee of good design.
- Use existing `variant` and `size` before adding specific classes.
- `className` is fine for composition, layout and small adjustments; avoid systematically overriding the component API.
- Do not replace structural semantic elements (`main`, `nav`, `section`, `form`, `label`) with UI components.
- Prefer Button, Input, Textarea, Select, Checkbox, RadioGroup, Switch, Dialog, AlertDialog, Sheet, DropdownMenu, Popover, Tooltip, Badge, Table, Tabs, Skeleton, Alert and Separator when available and suitable.
- Check focus, keyboard, accessible names, disabled states and validation messages.
- Do not mix icon libraries without reason; respect the one already adopted.

## Care
- The API may differ between versions and configurations. Never invent imports, props or component names.
- Do not install packages or run a CLI without authorisation.
- Do not convert every HTML tag into a shadcn component: semantic HTML remains right for structure and content.
