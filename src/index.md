# Getting started

Vitetheme extends the default VitePress theme with Geist fonts, light and dark palettes, and [interactive examples](./components.md).

## Install

From your project's root, install the theme from a local checkout:

```sh
npm install -D vitepress@2.0.0-alpha.17 vue@3 --install-links ~/Documents/vitetheme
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
