<script setup lang="ts">
import { BookOpen, Check, Database, FileText, Settings, Terminal } from '@lucide/vue';
import Diagram from './Diagram.vue';
import DiagramArrow from './DiagramArrow.vue';
import DiagramNode from './DiagramNode.vue';

const icons = { database: Database, check: Check, settings: Settings, terminal: Terminal, book: BookOpen, file: FileText };
type Step = [label: string, value: string, icon?: keyof typeof icons];
defineProps<{ steps: Step[] }>();
</script>

<template>
    <Diagram role="img" :aria-label="steps.map(([label, value]) => `${label}: ${value}`).join(' then ')">
        <template v-for="([label, value, icon = 'file'], i) in steps" :key="i">
            <DiagramArrow v-if="i" />
            <DiagramNode>
                <component :is="icons[icon]" aria-hidden="true" />
                {{ label }}
                <span>{{ value }}</span>
            </DiagramNode>
        </template>
    </Diagram>
</template>
