# Biblioteca de referências oficiais — UI/UX Product Engineer

Esta biblioteca orienta a pesquisa dos agentes. Os links são pontos de partida, não uma lista fechada. Consultar a documentação da tecnologia realmente usada no projeto e confirmar se a página continua atualizada antes de aplicar uma recomendação.

## Princípios transversais e acessibilidade

- WCAG 2.2 (W3C): https://www.w3.org/TR/WCAG22/
- WAI — recursos e padrões de acessibilidade: https://www.w3.org/WAI/
- WAI-ARIA Authoring Practices: https://www.w3.org/WAI/ARIA/apg/
- MDN Web Docs: https://developer.mozilla.org/
- web.dev — Learn Accessibility: https://web.dev/learn/accessibility/
- Inclusive Components: https://inclusive-components.design/
- The A11Y Project: https://www.a11yproject.com/

## UX, pesquisa e conteúdo

- Nielsen Norman Group — artigos e métodos UX: https://www.nngroup.com/articles/
- GOV.UK Service Manual — user research e design: https://www.gov.uk/service-manual
- GOV.UK Design System: https://design-system.service.gov.uk/
- 18F Methods: https://methods.18f.gov/
- Material Design — fundamentos e usabilidade: https://m3.material.io/
- Microsoft Fluent 2: https://fluent2.microsoft.design/

## Web — padrões, frameworks e componentes

- Vercel Web Interface Guidelines: https://vercel.com/design/guidelines
- MDN HTML: https://developer.mozilla.org/en-US/docs/Web/HTML
- MDN CSS: https://developer.mozilla.org/en-US/docs/Web/CSS
- web.dev: https://web.dev/
- React: https://react.dev/
- Next.js: https://nextjs.org/docs
- Vue: https://vuejs.org/guide/
- Nuxt: https://nuxt.com/docs
- Svelte: https://svelte.dev/docs
- Angular: https://angular.dev/
- Tailwind CSS: https://tailwindcss.com/docs
- shadcn/ui: https://ui.shadcn.com/docs
- Radix UI: https://www.radix-ui.com/primitives/docs/overview/introduction
- Base UI: https://base-ui.com/
- React Aria: https://react-spectrum.adobe.com/react-aria/
- Storybook: https://storybook.js.org/docs
- Bootstrap: https://getbootstrap.com/docs/
- US Web Design System: https://designsystem.digital.gov/

## Mobile — iOS, Android e multiplataforma

- Apple Human Interface Guidelines: https://developer.apple.com/design/human-interface-guidelines/
- Apple Design Resources: https://developer.apple.com/design/resources/
- Android Design: https://developer.android.com/design
- Material Design 3: https://m3.material.io/
- Android accessibility: https://developer.android.com/guide/topics/ui/accessibility
- React Native: https://reactnative.dev/docs/getting-started
- Expo: https://docs.expo.dev/
- Flutter: https://docs.flutter.dev/
- Flutter accessibility: https://docs.flutter.dev/ui/accessibility
- Ionic: https://ionicframework.com/docs
- Kotlin Multiplatform: https://kotlinlang.org/docs/multiplatform.html

## Desktop

- Apple Human Interface Guidelines: https://developer.apple.com/design/human-interface-guidelines/
- Microsoft Fluent 2: https://fluent2.microsoft.design/
- Windows App Design: https://learn.microsoft.com/en-us/windows/apps/design/
- macOS AppKit: https://developer.apple.com/documentation/appkit
- Electron: https://www.electronjs.org/docs/latest/
- Tauri: https://tauri.app/start/
- Qt Design Studio / Qt docs: https://doc.qt.io/

## Design systems, visual language e prototipagem

- Material Design 3: https://m3.material.io/
- Apple HIG: https://developer.apple.com/design/human-interface-guidelines/
- Fluent 2: https://fluent2.microsoft.design/
- Carbon Design System: https://carbondesignsystem.com/
- Atlassian Design System: https://atlassian.design/
- Shopify Polaris: https://polaris.shopify.com/
- Adobe Spectrum: https://spectrum.adobe.com/
- Ant Design: https://ant.design/
- Chakra UI: https://chakra-ui.com/
- Mantine: https://mantine.dev/
- Figma Help Center: https://help.figma.com/

## Motion, gráficos e dados

- Material motion: https://m3.material.io/styles/motion/overview
- Apple motion HIG: https://developer.apple.com/design/human-interface-guidelines/motion
- Motion (React): https://motion.dev/docs
- Framer Motion: https://www.framer.com/motion/
- D3: https://d3js.org/
- Apache ECharts: https://echarts.apache.org/en/index.html
- Recharts: https://recharts.org/en-US/

## Qualidade, testes e desempenho

- Playwright: https://playwright.dev/docs/intro
- Cypress: https://docs.cypress.io/
- Vitest: https://vitest.dev/guide/
- Testing Library: https://testing-library.com/docs/
- Lighthouse: https://developer.chrome.com/docs/lighthouse/overview/
- Core Web Vitals: https://web.dev/articles/vitals
- axe-core: https://github.com/dequelabs/axe-core
- Android UI testing: https://developer.android.com/training/testing
- Xcode UI testing: https://developer.apple.com/documentation/xctest/user_interface_tests

## Regras de utilização

1. Priorizar documentação oficial da plataforma, framework ou biblioteca instalada no repositório.
2. Para requisitos de acessibilidade, usar WCAG/WAI como referência normativa; não tratar artigos ou opiniões como norma.
3. Confirmar a versão usada no `package.json`, lockfile, `Podfile`, `pubspec.yaml`, Gradle ou ficheiros equivalentes. Não aplicar APIs de versões diferentes sem verificar.
4. Não copiar interfaces de concorrentes. Usar referências para compreender padrões, comportamento, acessibilidade e convenções.
5. Não assumir que um padrão iOS se aplica a Android, nem que um padrão Web se aplica a Mobile/Desktop.
6. Se fontes discordarem, explicar o conflito e dar prioridade à documentação oficial e à plataforma-alvo.
7. Registar no relatório as fontes consultadas, o que foi aproveitado e a data da consulta.
8. Nunca inventar uma referência, API, componente, guideline ou resultado de teste.
