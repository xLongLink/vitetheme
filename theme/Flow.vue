<script setup lang="ts">
import { BookOpen, Check, Database, FileText, Settings, Terminal } from '@lucide/vue';

const icons = { database: Database, check: Check, settings: Settings, terminal: Terminal, book: BookOpen, file: FileText };
type Step = [label: string, value: string, icon?: keyof typeof icons];
defineProps<{ steps: Step[] }>();
</script>

<template>
    <svg class="lesson flow" :class="{ pair: steps.length === 2 }" :viewBox="`0 0 ${steps.length * 156} 126`" role="img"
        :aria-label="steps.map(([label, value]) => `${label}: ${value}`).join(' then ')">
        <g v-for="([label, value, icon = 'file'], i) in steps" :key="i" :transform="`translate(${78 + i * 156} 0)`">
            <path v-if="i" d="M-90 63h24m-7-7 7 7-7 7" fill="none" stroke="currentColor" stroke-width="2" />
            <rect x="-61" y="10" width="122" height="106" rx="10" />
            <component :is="icons[icon]" x="-14" y="22" :size="28" :stroke-width="1.6" />
            <text y="73" font-size="13">{{ label }}</text>
            <text y="98" class="value">{{ value }}</text>
        </g>
    </svg>
</template>

<style scoped>
.flow { text-anchor: middle; max-width: 640px }
.flow.pair { max-width: 440px }
rect { fill: #778ee21a; stroke: #778ee2 }
g:last-child rect { fill: var(--vp-c-brand-soft); stroke: var(--example-accent, #10ab90) }
.value { font-size: 18px; font-weight: 700; fill: light-dark(#445ab6, #afc0ff) }
g:last-child .value { fill: var(--vp-c-text-1) }
</style>
