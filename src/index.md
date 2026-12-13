---
title: Overview
pageClass: overview
sidebar: false
layout: page
---

<script setup>
import { BookOpen, Frame, Heading, Palette, Terminal, Workflow } from '@lucide/vue'

const features = [
    [BookOpen, 'Getting started', 'Install Vitetheme and connect it to your VitePress site.', './getting-started.html'],
    [Palette, 'Appearance', 'Choose an accent and set the default light or dark mode.', './getting-started.html#appearance'],
    [Heading, 'Section introductions', 'Group a section label, heading, and opening paragraph.', './components.html#section-introductions'],
    [Terminal, 'Code and output', 'Switch between a code sample and its console output.', './components.html#code-and-output'],
    [Frame, 'Preview panels', 'Frame a live example with a caption and an accent background.', './components.html#preview-panels'],
    [Workflow, 'Processes', 'Connect labeled steps to show how a process works.', './components.html#processes']
]
</script>

<main class="vp-doc">

<header class="intro">

# A documentation theme for VitePress

Vitetheme pairs Geist typography with interactive code examples, diagrams, and two accent colors for light and dark modes.

<div class="install-command">

```sh
npm i -D github:xLongLink/vitetheme
```

</div>

<svg viewBox="0 0 240 240" width="240" height="240" aria-hidden="true" fill="currentColor">
  <path d="M8 32h64l80 176H88z" />
  <path d="M88 208 168 32h64l-80 176z" />
  <path d="M88 208 168 32h64l-80 176z" fill="white" opacity=".22" />
  <path d="M88 208h64l-32-70z" fill="black" opacity=".24" />
  <path d="M92 32h56l-28 62z" />
</svg>

</header>

<nav class="core-links" aria-label="Features">
  <a v-for="[icon, title, description, href] in features" :key="href" :href="href">
    <span class="core-link-content">
      <strong><component :is="icon" :size="20" :stroke-width="1.5" aria-hidden="true" />{{ title }}</strong>
      <span>{{ description }}</span>
    </span>
  </a>
</nav>

</main>
