<SectionIntro label="Guide">

# Components

Choose Purple or Teal in the navigation bar to preview the accent on links and examples.

</SectionIntro>

## Section introductions

Wrap a heading and its opening paragraph in `SectionIntro` to center them below a section label, as shown at the top of this page.

```md
<SectionIntro label="Guide">

# Components

Use these components directly in Markdown.

</SectionIntro>
```

## Code and output

Use the switch to compare the code with its output.

<CodeExample>

```js
console.log(2 ** 8)
```

<template #console>

```text
256
```

</template>
</CodeExample>

## Preview panels

`Principle` frames Markdown or a Vue component with an optional caption.

<Principle caption="Site configuration">

Set `base` to the path where the site is published. For example, a project at `example.com/docs/` uses `/docs/`.

</Principle>

## Processes

`Flow` connects steps in order. Each step contains a label, a value, and an optional icon.

<Principle caption="Building a documentation site">
    <Flow :steps="[['Source', 'Markdown', 'file'], ['Build', 'VitePress', 'terminal'], ['Output', 'HTML', 'check']]" />
</Principle>
