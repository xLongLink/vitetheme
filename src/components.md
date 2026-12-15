# Components

## Section introductions

Vitetheme centers the first `#` heading below the sidebar group name and page icon. For example, this page starts with:

```md
# Components
```

Define the group and icon once in `.vitepress/config.mts`:

```ts
import { Blocks } from '@lucide/vue'
import { sidebar } from 'vitetheme/config'

const groups = await sidebar([{
    text: 'Guide',
    items: [{ text: 'Components', link: '/components', icon: Blocks }]
}])
```

## Code blocks {#code-and-output}

Start a Markdown fence with ` ```python ` to get a framed example with line numbers and a copy button.

```python
for bits in (8, 16, 24):
    values = 2 ** bits
    print(f"{bits} bits: {values:,} values")
```

## Tables

Tables use the handwritten style by default. Set `sketchTables: false` in the page frontmatter for standard tables.
Both table styles support separators. In the table body, use `---` in every cell
for a single line or `===` for a double line above the next row.

```md
| Item | Count |
| --- | ---: |
| Scripts | 3 |
| --- | --- |
| Tests | 5 |
| === | === |
| **Total** | **8** |
```

| Item | Count |
| --- | ---: |
| Scripts | 3 |
| --- | --- |
| Tests | 5 |
| === | === |
| **Total** | **8** |

## Preview panels

`Principle` displays an optional caption below the frame. Use the default slot for Markdown or the `#visual` slot for a diagram that provides its own panels.

<Principle caption="The base path matches the directory where the site is published.">

For `example.com/docs/`, set `base: '/docs/'` in `.vitepress/config.mts`.

</Principle>

## Processes

Use a `mermaid` fence to draw a process.

```mermaid
flowchart LR
    A("Source<br/>Markdown") --> B("Build<br/>VitePress"):::primary
    B --> C("Output<br/>HTML"):::output
```

Use parentheses for rounded cards. `:::primary` applies the theme accent to a node’s border and label. `:::output` accents only the border. To show two outputs, draw two arrows from the same step:

```mermaid
flowchart LR
    A(Source) --> B(Build)
    B --> C(HTML):::output
    B --> D(Search index):::output
```
