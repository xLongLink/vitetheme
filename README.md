<div align="center">

<img src="src/public/mark.svg" width="88" alt="" />

<h1>Vitetheme</h1>

A VitePress theme for technical documentation with Geist typography, <br />
numbered code examples, and diagrams you can write in Markdown.

[![Publish showcase](https://github.com/xLongLink/vitetheme/actions/workflows/pages.yml/badge.svg)](https://github.com/xLongLink/vitetheme/actions/workflows/pages.yml)
[![License: Apache 2.0](https://img.shields.io/badge/License-Apache_2.0-blue.svg)](LICENSE)

[Live showcase](https://xlonglink.github.io/vitetheme/) · [Component examples](https://xlonglink.github.io/vitetheme/components.html)

</div>

<br />

## What it does

Vitetheme extends the default VitePress theme and enables local search.

- 🎨 **Appearance:** Switch between light and dark modes and choose a purple, blue, emerald or slate accent.
- 🏠 **Landing pages:** Use `Landing` to combine artwork, an install command, and feature cards. See the [showcase source](src/index.md).
- 📖 **Section introductions:** Display the sidebar group and page icon above the first heading.
- 💻 **Code blocks:** Add line numbers, a language label, and a copy button with standard Markdown fences.
- 🖼️ **Preview panels:** Wrap a live example in `Principle` and add an optional caption.
- 🔀 **Process diagrams:** Use `mermaid` fences for hand-drawn diagrams with Caveat lettering.

<br />

## Getting started

Requirements: Node.js 22.12 or later, npm, and Git.

Install Vitetheme from GitHub in your project root:

```sh
npm install -D vitepress@2.0.0-alpha.17 vue@3 github:xLongLink/vitetheme#main
```

Create `.vitepress/theme/index.ts` in your VitePress site root:

```ts
export { default } from 'vitetheme'
```

Add the preset to `.vitepress/config.mts`:

```ts
import { defineConfig } from 'vitepress'
import preset, { type ThemeConfig } from 'vitetheme/config'

export default defineConfig<ThemeConfig>({
  extends: preset,
  title: 'My project',
  themeConfig: {
    defaultAccent: 'Purple',
    sidebar: [{ text: 'Getting started', link: '/' }]
  }
})
```

Create `index.md` in the site root and start the development server there:

```sh
npx vitepress dev
```

Open [http://localhost:5173/](http://localhost:5173/). If your site lives in `docs/`, run `npx vitepress dev docs` from the project root instead.

<br />

## How it works

The theme registers [components you can use directly in Markdown](src/components.md). The preset supplies site defaults. Set your logo, navigation, and deployment base in `.vitepress/config.mts`.

- **Accent:** Set `themeConfig.defaultAccent` to `'Purple'`, `'Blue'`, `'Emerald'` or `'Slate'` for first-time visitors. The browser remembers each reader’s choice. Use `themeConfig.accent` instead to lock the color and hide the picker.
- **Color mode:** The site starts in dark mode. Set `appearance: true` to follow the reader’s system preference on the first visit.
- **Page outline:** Set `themeConfig.aside` to `true` to show the outline on the right.

<br />

## Contribute to Vitetheme

Run these commands from the repository root:

```sh
npm ci
npm run dev
```

Open [http://localhost:5173/vitetheme/](http://localhost:5173/vitetheme/) to preview the showcase. Run `npm run build` to check static rendering.

<br />

---

<div align="center">

LongLink - 2026

[Apache 2.0 license](LICENSE) &nbsp; · &nbsp; [Documentation](https://xlonglink.github.io/vitetheme/getting-started.html) &nbsp; · &nbsp; [Issues](https://github.com/xLongLink/vitetheme/issues)

</div>

---
