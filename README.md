# Vitetheme

A reusable VitePress theme with Geist typography, light and dark palettes, local search, and numbered code examples.

[Live showcase](https://xlonglink.github.io/vitetheme/) · [Component examples](https://xlonglink.github.io/vitetheme/components.html)

## Use in a project

Install from GitHub with Node.js 22.12+, npm, and Git:

```sh
npm install -D vitepress@2.0.0-alpha.17 vue@3 github:xLongLink/vitetheme#main
```

In your VitePress site root, create `.vitepress/theme/index.ts`:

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

Keep your own pages, logo, navigation, and deployment base in your site.
Set `defaultAccent` to `Purple` or `Teal` for first-time visitors. The browser remembers each reader's selection for this site.
Set `themeConfig.accent` instead to fix the color and hide the picker.
The preset defaults to dark mode and hides the right outline. Override with
`appearance: true` and `themeConfig: { aside: true }` as needed.

Create `index.md` in the site root and run `npx vitepress dev` there.
For a site under `docs/`, run `npx vitepress dev docs` from the project root.

## Components

See [the Markdown example](src/components.md) for usage.

- [Landing page example](src/index.md): `Landing` renders feature cards from `text`, `description`, `link`, and `icon`. Supply artwork, a title, and a shell fence in the `background`, `title`, and `install` slots.
- The first `#` heading inherits its group name and icon from `sidebar(groups)` or `sidebarLink(item)` in `vitetheme/config`.
- Standard Markdown code fences include an accent frame, language label, line numbers, and a copy button.
- `Principle` places an optional `caption` below the frame. Use `#visual` for diagrams that already have their own panels.
- `Flow` draws steps as `[label, value, icon]` tuples. Icons are `file` (default), `book`, `database`, `settings`, `terminal`, and `check`.
- `Diagram` accepts `DiagramNode`, `DiagramArrow`, `DiagramBranches` and an optional `#summary` slot for custom processes.

## Preview this repository

```sh
npm ci
npm run dev
```

Open http://localhost:5173/vitetheme/. Run `npm run build` to check static rendering.

## License

[Apache 2.0](LICENSE). Adapted from the [EZstorages documentation theme](https://github.com/xLongLink/ezstorage/tree/main/docs/.vitepress/theme).
