---
title: Overview
pageClass: overview
sidebar: false
layout: page
---

<script setup>
import { BookOpen, Frame, Heading, Palette, Terminal, Workflow } from '@lucide/vue'
import HeroMark from '../.vitepress/HeroMark.vue'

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

<div class="intro-copy">

# VitePress theme

Geist typography, interactive examples, and diagrams for your docs.

<div class="install-command">

```sh
npm i -D github:xLongLink/vitetheme
```

</div>

</div>

<HeroMark />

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
