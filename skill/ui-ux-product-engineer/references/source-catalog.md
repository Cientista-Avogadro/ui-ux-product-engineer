# Official reference library: UI/UX Product Engineer

This library guides the agents' research. The links are starting points, not a closed list. Consult the documentation of the technology actually used in the project and confirm the page is current before applying a recommendation.

## Cross-cutting principles and accessibility

- WCAG 2.2 (W3C): https://www.w3.org/TR/WCAG22/
- WAI accessibility resources and standards: https://www.w3.org/WAI/
- WAI-ARIA Authoring Practices: https://www.w3.org/WAI/ARIA/apg/
- MDN Web Docs: https://developer.mozilla.org/
- web.dev — Learn Accessibility: https://web.dev/learn/accessibility/
- Inclusive Components: https://inclusive-components.design/
- The A11Y Project: https://www.a11yproject.com/

## UX, research and content

- Nielsen Norman Group — UX articles and methods: https://www.nngroup.com/articles/
- GOV.UK Service Manual — user research and design: https://www.gov.uk/service-manual
- GOV.UK Design System: https://design-system.service.gov.uk/
- 18F Methods: https://methods.18f.gov/
- Material Design — foundations and usability: https://m3.material.io/
- Microsoft Fluent 2: https://fluent2.microsoft.design/

## Web: standards, frameworks and components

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

## Mobile: iOS, Android and cross-platform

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

## Design systems, visual language and prototyping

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

## Motion, charts and data

- Material motion: https://m3.material.io/styles/motion/overview
- Apple motion HIG: https://developer.apple.com/design/human-interface-guidelines/motion
- Motion (React): https://motion.dev/docs
- Framer Motion: https://www.framer.com/motion/
- D3: https://d3js.org/
- Apache ECharts: https://echarts.apache.org/en/index.html
- Recharts: https://recharts.org/en-US/

## Quality, testing and performance

- Playwright: https://playwright.dev/docs/intro
- Cypress: https://docs.cypress.io/
- Vitest: https://vitest.dev/guide/
- Testing Library: https://testing-library.com/docs/
- Lighthouse: https://developer.chrome.com/docs/lighthouse/overview/
- Core Web Vitals: https://web.dev/articles/vitals
- axe-core: https://github.com/dequelabs/axe-core
- Android UI testing: https://developer.android.com/training/testing
- Xcode UI testing: https://developer.apple.com/documentation/xctest/user_interface_tests

## Usage rules

1. Prioritise official documentation of the platform, framework or library installed in the repository.
2. For accessibility requirements, use WCAG and WAI as the normative reference; do not treat articles or opinions as a standard.
3. Confirm the version in `package.json`, lockfile, `Podfile`, `pubspec.yaml`, Gradle or equivalent. Do not apply APIs from other versions without checking.
4. Do not copy competitor interfaces. Use references to understand patterns, behaviour, accessibility and conventions.
5. Do not assume an iOS pattern applies to Android, or a Web pattern to Mobile or Desktop.
6. If sources disagree, explain the conflict and give priority to official documentation and the target platform.
7. Record in the report the sources consulted, what was used and the date.
8. Never invent a reference, API, component, guideline or test result.
