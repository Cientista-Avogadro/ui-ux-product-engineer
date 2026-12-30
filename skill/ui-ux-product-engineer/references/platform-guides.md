# Platform selection guide

## Responsive web and PWA
Check:
- HTML semantics before ARIA;
- keyboard navigation, visible focus and focus management;
- fluid layouts, zoom, reflow and breakpoints;
- forms, validation and autocomplete;
- loading, empty, error, success and offline states;
- performance, Core Web Vitals and accessibility;
- behaviour in supported browsers and devices.

Main sources: MDN, W3C/WAI, web.dev, Vercel Web Interface Guidelines and the documentation of the installed framework or library.

## iOS
Check:
- Human Interface Guidelines and iOS conventions;
- safe areas, Dynamic Type and VoiceOver;
- gestures and accessible alternatives;
- navigation, sheets, dialogs and permissions;
- network states, notifications and haptic feedback when applicable;
- consistency with native components and user expectations.

Main sources: Apple HIG, Apple Developer Documentation and the installed framework documentation.

## Android
Check:
- Android Design and Material 3 when appropriate;
- touch sizes, TalkBack and font scale;
- edge to edge, insets and system bars;
- system navigation, back behaviour and permissions;
- keyboard, offline states and different densities and screens;
- adaptation to supported Android versions.

Main sources: Android Developers, Material 3 and the installed framework documentation.

## React Native, Expo, Flutter, Ionic
Do not assume a cross-platform app must imitate the Web.
Check:
- components and APIs actually used;
- platform differences;
- navigation, keyboard, safe areas and gestures;
- performance on real devices;
- native accessibility and offline behaviour;
- installed libraries and their versions.

Main sources: official documentation of the technology and Apple and Android guidelines.

## Desktop
Check:
- Windows, macOS or Linux conventions;
- resizing, windows, density and adaptive layouts;
- menus, shortcuts, focus and keyboard navigation;
- drag areas, title bars and window behaviour;
- accessibility, display scaling and multiple monitors;
- operating system integration without losing consistency.

Main sources: Microsoft Windows App Design, Apple HIG, and Electron, Tauri or Qt depending on the stack.

## TV, wearable, kiosk and others
Do not automatically reuse mobile or web patterns.
Identify viewing distance, input method, physical context, accessibility, hardware constraints and specific official guidelines. If there is no adequate source, state the uncertainty and ask for human validation.

## Multi-platform projects
Keep a shared visual identity where it makes sense, but allow native interaction patterns. Separate:
- shared tokens and brand;
- truly shareable components;
- platform-specific adaptations;
- QA criteria per platform.
