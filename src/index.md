---
title: Overview
pageClass: overview
sidebar: false
layout: page
---

<script setup>
import { ArrowUpRight, BookOpen, ChevronRight, Frame, Heading, Palette, Terminal, Workflow } from '@lucide/vue'
import Contours from '../.vitepress/Contours.vue'
import '../.vitepress/landing.css'

const features = [
    [BookOpen, 'Getting started', 'Install Vitetheme and connect it to your VitePress site.', './getting-started.html'],
    [Palette, 'Appearance', 'Choose an accent and set the default light or dark mode.', './getting-started.html#appearance'],
    [Heading, 'Section introductions', 'Show the sidebar label and icon above a chapter heading.', './components.html#section-introductions'],
    [Terminal, 'Code blocks', 'Display numbered code examples with Markdown fences.', './components.html#code-and-output'],
    [Frame, 'Preview panels', 'Frame a live example with a caption and an accent background.', './components.html#preview-panels'],
    [Workflow, 'Processes', 'Connect labeled steps to show how a process works.', './components.html#processes']
]

/** Position the highlight relative to the hovered card. */
function moveHighlight(event) {
    if (event.pointerType === 'touch') return
    const card = event.currentTarget
    const bounds = card.getBoundingClientRect()
    card.style.setProperty('--spot', `${event.clientX - bounds.left}px ${event.clientY - bounds.top}px`)
}
</script>

<main class="vp-doc">

<Contours />

<header class="intro">

<div class="intro-copy">

<h1>VitePress <span>Theme</span></h1>

Geist typography, numbered code examples, and diagrams for your documentation.

<div class="install-command">
  <ChevronRight class="prompt" :size="18" aria-hidden="true" />

```sh
npm i -D github:xLongLink/vitetheme#main
```

</div>

</div>

</header>

<nav class="core-links" aria-label="Features">
  <a v-for="[icon, title, description, href] in features" :key="href" :href="href" @pointermove="moveHighlight">
    <ArrowUpRight class="card-arrow" :size="18" aria-hidden="true" />
    <span class="core-link-content">
      <strong><component :is="icon" :stroke-width="1.75" aria-hidden="true" />{{ title }}</strong>
      <span>{{ description }}</span>
    </span>
  </a>
</nav>

</main>
