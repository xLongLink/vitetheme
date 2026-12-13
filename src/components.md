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

## Preview panels

`Principle` displays an optional caption below the frame. Use the default slot for Markdown or the `#visual` slot for a diagram that provides its own panels.

<Principle caption="The base path matches the directory where the site is published.">

For `example.com/docs/`, set `base: '/docs/'` in `.vitepress/config.mts`.

</Principle>

## Processes

`Flow` connects steps in order. Each step contains a label, a value, and an optional icon.

<Principle caption="VitePress converts Markdown files into HTML pages.">
    <template #visual>
        <Flow :steps="[['Source', 'Markdown', 'file'], ['Build', 'VitePress', 'terminal'], ['Output', 'HTML', 'check']]" />
    </template>
</Principle>

For a process with two outputs, place `DiagramBranches` after the last shared step:

```vue
<Diagram>
    <DiagramNode>Source</DiagramNode>
    <DiagramArrow />
    <DiagramNode>Build</DiagramNode>
    <DiagramBranches>
        <DiagramNode>HTML</DiagramNode>
        <DiagramNode>Search index</DiagramNode>
    </DiagramBranches>
</Diagram>
```
