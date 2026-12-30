# Guia de seleção por plataforma

## Web responsiva e PWA
Verificar:
- semântica HTML antes de ARIA;
- navegação por teclado, foco visível e gestão de foco;
- layouts fluidos, zoom, reflow e breakpoints;
- formulários, validação e autocomplete;
- estados loading, empty, error, success e offline;
- performance, Core Web Vitals e acessibilidade;
- comportamento em browsers e dispositivos suportados.

Fontes principais: MDN, W3C/WAI, web.dev, Vercel Web Interface Guidelines e documentação do framework/biblioteca instalada.

## iOS
Verificar:
- Human Interface Guidelines e convenções iOS;
- safe areas, Dynamic Type e VoiceOver;
- gestos e alternativas acessíveis;
- navegação, sheets, dialogs e permissões;
- estados de rede, notificações e feedback háptico quando aplicável;
- consistência com componentes nativos e expectativas do utilizador.

Fontes principais: Apple HIG, Apple Developer Documentation e documentação da framework instalada.

## Android
Verificar:
- Android Design e Material 3 quando apropriado;
- tamanhos de toque, TalkBack e escala de fonte;
- edge-to-edge, insets e barras do sistema;
- navegação de sistema, back behavior e permissões;
- teclado, estados offline e diferentes densidades/ecrãs;
- adaptação a versões Android suportadas.

Fontes principais: Android Developers, Material 3 e documentação da framework instalada.

## React Native / Expo / Flutter / Ionic
Não assumir que uma app multiplataforma deve imitar exatamente a Web.
Verificar:
- componentes e APIs realmente usados;
- diferenças de plataforma;
- navegação, teclado, safe areas e gestos;
- desempenho em dispositivos reais;
- acessibilidade nativa e comportamento offline;
- bibliotecas instaladas e respetivas versões.

Fontes principais: documentação oficial da tecnologia e guidelines Apple/Android.

## Desktop
Verificar:
- convenções de Windows, macOS ou Linux;
- redimensionamento, janelas, densidade e layouts adaptáveis;
- menus, atalhos, foco e navegação por teclado;
- áreas de arrastar, barras de título e comportamento de janelas;
- acessibilidade, escalas de ecrã e múltiplos monitores;
- integração com o sistema operativo sem sacrificar consistência.

Fontes principais: Microsoft Windows App Design, Apple HIG, Electron/Tauri/Qt conforme a stack.

## TV, wearable, kiosk e outros
Não reutilizar automaticamente padrões mobile ou web.
Identificar distância de visualização, método de input, contexto físico, acessibilidade, restrições de hardware e guidelines oficiais específicas. Se não houver fonte adequada, declarar a incerteza e pedir validação humana.

## Projetos multi-plataforma
Manter uma base de identidade visual partilhada quando fizer sentido, mas permitir padrões de interação nativos. Separar:
- tokens e marca partilhados;
- componentes realmente partilháveis;
- adaptações específicas por plataforma;
- critérios de QA por plataforma.
