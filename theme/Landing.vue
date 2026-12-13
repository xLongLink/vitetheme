<script setup lang="ts">
import { ArrowUpRight, ChevronRight } from '@lucide/vue';
import { useData, withBase } from 'vitepress';
import type { Component } from 'vue';
import './landing.css';

type Feature = { text: string; description: string; link: string; icon: Component };
defineProps<{ features: readonly Feature[] }>();
const { site } = useData();

function href(link: string) {
    if (!link.startsWith('/') || link.startsWith('//')) return link;
    const path = site.value.cleanUrls ? link : link.replace(/\/[^/.?#]+(?=[?#]|$)/, '$&.html');
    return withBase(path);
}

function moveHighlight(event: PointerEvent) {
    if (event.pointerType === 'touch') return;
    const card = event.currentTarget as HTMLElement;
    const bounds = card.getBoundingClientRect();
    card.style.setProperty('--spot', `${event.clientX - bounds.left}px ${event.clientY - bounds.top}px`);
}
</script>

<template>
    <main class="vp-doc">
        <div v-if="$slots.background" class="landing-background" aria-hidden="true">
            <slot name="background" />
        </div>
        <header class="intro">
            <h1><slot name="title" /></h1>
            <slot />
            <div v-if="$slots.install" class="install-command">
                <ChevronRight class="prompt" :size="18" aria-hidden="true" />
                <slot name="install" />
            </div>
        </header>
        <nav class="core-links" aria-label="Features">
            <a v-for="{ link, text, description, icon } in features" :key="link" :href="href(link)" @pointermove="moveHighlight">
                <ArrowUpRight class="card-arrow" :size="18" aria-hidden="true" />
                <strong><component :is="icon" :stroke-width="1.75" aria-hidden="true" />{{ text }}</strong>
                <span>{{ description }}</span>
            </a>
        </nav>
    </main>
</template>
