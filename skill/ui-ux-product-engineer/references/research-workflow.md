# Agent research protocol

## Goal
Before proposing visual or technical changes, identify the product type, platform, stack and conventions already adopted. Research must support concrete decisions, not produce a collection of unused links.

## 1. Identify the project context
Inspect, without changing:
- README, documentation and folder structure;
- manifests and lockfiles (`package.json`, `pnpm-lock.yaml`, `yarn.lock`, `Podfile`, `pubspec.yaml`, Gradle, `Cargo.toml` and others);
- framework, version, navigation system and component library;
- existing tokens, theme, typography, icons and patterns;
- supported targets, breakpoints, screen sizes and accessibility requirements.

Classify the target as one or more of: responsive Web or PWA; iOS; Android; cross-platform mobile; Windows, macOS or Linux desktop; TV, wearable, kiosk or other specialised environment.

With more than one target, assess each separately. Do not assume one solution serves all.

## 2. Select sources
Consult `references/source-catalog.md` and `references/platform-guides.md`.
Select first:
1. official platform documentation;
2. official documentation of the framework and installed UI library;
3. official accessibility standards;
4. established design systems for interaction patterns;
5. recognised secondary sources only as a complement.

Not every source is needed. Select only those relevant to the decision at hand.

## 3. Research by problem
Examples:
- Web navigation: navigation patterns, keyboard, focus, semantics and responsiveness.
- Forms: labels, validation, error messages, autocomplete, keyboard and data loss prevention.
- Mobile: safe areas, gestures, touch targets, virtual keyboard, native navigation, permissions and offline states.
- Desktop: shortcuts, menus, resizing, density, focus, accessibility and operating system conventions.
- Data: tables, filters, pagination, charts, empty states and feedback.
- Accessibility: WCAG, contrast, focus, screen readers, reduced motion and keyboard navigation.
- Performance: metrics and tools suited to the environment, without speculative optimisation.

## 4. Apply with judgement
For each important recommendation, document: observed problem; recommendation; source and link; why it fits the platform; expected impact; risk or trade-off; how to validate.

Do not implement a pattern only because it appears in a gallery or inspiration site. Adapt to the product, users, context and existing system.

## 5. Restrictions
- Research does not authorise code changes.
- During the audit, stay read only.
- Do not install dependencies or change the stack without approval.
- Do not replace existing components without checking the installed API and version.
- Do not force shadcn/ui on non-React projects or where it does not fit.
- Preserve native HTML semantics; use library components when they offer adequate behaviour and accessibility.
- Without Web access, use installed local documentation and state that limitation.

## 6. Evidence in the report
Add a `References consulted` section to the report:
| Source | Platform or topic | Decision supported |
|---|---|---|
| Official URL | Web, Mobile, Desktop, A11y | short summary |

Clearly separate normative requirements, official recommendations and visual inspiration.
