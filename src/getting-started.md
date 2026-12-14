---
sketchTables: true
---

# Getting started

Vitetheme extends the default VitePress theme with Geist fonts, light and dark palettes, and [numbered code examples](./components.md#code-and-output).

## Install

From your project's root, install the theme from GitHub:

```sh
npm install -D vitepress@2.0.0-alpha.17 vue@3 github:xLongLink/vitetheme#main
```

## Enable the theme

Create `.vitepress/theme/index.ts` in the VitePress site root:

```ts
export { default } from 'vitetheme'
```

Extend the preset in `.vitepress/config.mts`:

```ts
import { defineConfig } from 'vitepress'
import preset from 'vitetheme/config'

export default defineConfig({
  extends: preset,
  title: 'My project',
  themeConfig: {
    sidebar: [{ text: 'Getting started', link: '/' }]
  }
})
```

Set `title`, `base`, navigation, and sidebar links in your own config. The preset enables local search and starts in dark mode.

## Appearance

Set `themeConfig.accent` to fix the accent and hide the color picker. Each accent supports light and dark modes.

| Accent | Project type |
| --- | --- |
| `'Purple'` | LongLink Solutions |
| `'Blue'` | Python libraries |
| `'Emerald'` | Services and workers |
| `'Slate'` | Platform and organization documentation |

Omit `accent` to let readers choose their own color. `defaultAccent` sets the initial choice.

The light and dark mode switch works independently. To follow the reader's system setting on the first visit, set `appearance: true` in `.vitepress/config.mts`.
