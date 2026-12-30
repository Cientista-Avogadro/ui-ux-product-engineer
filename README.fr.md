# UI/UX Product Engineer

[English](README.md) | [Português](README.pt.md) | Français | [简体中文](README.zh-CN.md)

Une skill pour Claude Code qui aide à auditer et à améliorer la qualité visuelle,
l'expérience utilisateur, l'accessibilité et l'implémentation frontend de projets
existants. Elle répond dans la langue dans laquelle vous écrivez. Ses instructions sont
rédigées en anglais.

## Contenu

- La skill `/ui-ux-product-engineer` : d'abord un diagnostic en lecture seule, puis l'implémentation uniquement après votre accord.
- Inspection dans le navigateur quand l'application tourne, et un niveau de vérification pour chaque constat.
- Cinq agents : audit visuel, design systems, revue UX, refactorisation frontend et QA visuelle.
- Des références sur l'accessibilité, les principes de design, les plateformes, la recherche, shadcn/ui et la microcopie.
- Des modèles de rapport d'audit.
- `evals/` : une page avec des défauts connus pour évaluer la skill.

## Installation

### Avec npx

Nécessite Node.js 18 ou version ultérieure. Installe la skill et les cinq agents sous Windows, macOS et Linux :

```sh
npx ui-ux-product-engineer install
```

L'installateur ne remplace pas les fichiers existants. Pour mettre à jour, sauvegardez vos
modifications locales puis exécutez :

```sh
npx ui-ux-product-engineer install --force
```

`--force` remplace le dossier de cette skill et les agents portant le même nom. Les autres agents sont conservés.

### Windows, depuis un clone

```powershell
git clone https://github.com/Cientista-Avogadro/ui-ux-product-engineer
cd ui-ux-product-engineer
Set-ExecutionPolicy -Scope Process Bypass
.\install.ps1
```

Utilisez `.\install.ps1 -Force` pour remplacer une installation existante.

### Manuelle

Copiez `skill/ui-ux-product-engineer/` dans `~/.claude/skills/` et les fichiers de `agents/` dans `~/.claude/agents/`.

`npx skills add` installe uniquement la skill, pas les agents.

## Utilisation

Redémarrez Claude Code, ouvrez le projet à auditer et exécutez :

```text
/ui-ux-product-engineer
```

La skill analyse le projet et propose un plan. Elle ne modifie aucun fichier sans votre accord.

## Mise à jour depuis la version 1.x

Depuis la version 2.0, les agents portent le préfixe `uxpe-`. L'installateur ne supprime pas
les anciens. Si vous ne les utilisiez que pour cette skill, supprimez `design-system-specialist.md`,
`frontend-refactor.md`, `ui-auditor.md`, `ux-reviewer.md` et `visual-qa.md` de `~/.claude/agents`.
Les règles Git ne sont plus appliquées ; elles se trouvent dans `skill/ui-ux-product-engineer/optional/`.

## Limites

La skill ne remplace ni les tests, ni la revue humaine, ni la recherche utilisateur, ni un
conseil juridique. Vérifiez toujours les modifications et les résultats dans votre projet.

## Licence

Apache 2.0. Voir [LICENSE](LICENSE).
