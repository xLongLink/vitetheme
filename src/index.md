---
title: Overview
pageClass: overview
sidebar: false
layout: page
---

<script setup>
import { BookOpen, Frame, Heading, Palette, Terminal, Workflow } from '@lucide/vue'
import Contours from '../.vitepress/Contours.vue'

const features = [
    {
        text: 'Getting started', link: '/getting-started', icon: BookOpen,
        description: 'Install Vitetheme and connect it to your VitePress site.'
    },
    {
        text: 'Appearance', link: '/getting-started#appearance', icon: Palette,
        description: 'Set the default light or dark mode for your site.'
    },
    {
        text: 'Section introductions', link: '/components#section-introductions', icon: Heading,
        description: 'Show the sidebar label and icon above a chapter heading.'
    },
    {
        text: 'Code blocks', link: '/components#code-and-output', icon: Terminal,
        description: 'Display numbered code examples with Markdown fences.'
    },
    {
        text: 'Preview panels', link: '/components#preview-panels', icon: Frame,
        description: 'Frame a live example with a caption and an accent background.'
    },
    {
        text: 'Processes', link: '/components#processes', icon: Workflow,
        description: 'Connect labeled steps to show how a process works.'
    }
]
</script>

<Landing :features="features">
  <template #background><Contours /></template>
  <template #title>VitePress <span>Theme</span></template>

Geist typography, numbered code examples, and diagrams for your documentation.

<template #install>

```sh
npm i -D github:xLongLink/vitetheme#main
```

</template>
</Landing>
