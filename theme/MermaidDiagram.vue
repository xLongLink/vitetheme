<script setup lang="ts">
import { onMounted, ref, useId, watch } from 'vue';
import Principle from './Principle.vue';

const props = defineProps<{ source: string }>();
const id = `diagram-${useId()}`;
const svg = ref('');

onMounted(() => {
    watch(() => props.source, async (source, _, onCleanup) => {
        let active = true;
        onCleanup(() => { active = false });
        svg.value = '';
        try {
            const { default: mermaid } = await import('./mermaid');
            await document.fonts.load('600 24px Caveat');
            if (!active) return;
            const result = await mermaid.render(id, source);
            if (active) svg.value = result.svg;
        } catch (error) {
            console.error('Could not render Mermaid diagram', error);
        }
    }, { immediate: true });
});
</script>

<template>
    <Principle>
        <template #visual>
            <div class="diagram">
                <div v-if="svg" v-html="svg" />
                <pre v-else>{{ source }}</pre>
            </div>
        </template>
    </Principle>
</template>

<style scoped>
.diagram {
    padding: 20px 4%;
    border-radius: 12px;
    background: var(--vp-c-bg-soft);
    color: var(--vp-c-text-1);
    overflow-x: auto;
}
.diagram :deep(svg) { display: block; margin-inline: auto; height: auto }
.diagram :deep(svg.flowchart) { max-width: 650px !important }
.diagram :deep(.flowchart .label .row + .row tspan) { font-size: .88em }
.diagram :deep(.flowchart .rough-node) {
    --card-color: var(--vp-c-text-2);
    --card-tint: 9%;
}
.diagram :deep(.flowchart .rough-node.output) {
    --card-color: var(--vp-c-brand-1);
    --card-tint: 20%;
}
.diagram :deep(.flowchart .rough-node .label-container path:first-child) {
    stroke: color-mix(in srgb, var(--card-color) var(--card-tint), var(--vp-c-bg-soft));
}
.diagram :deep(.flowchart .rough-node .label-container path:last-child) { stroke: var(--card-color) }
.diagram :deep(.flowchart text), .diagram :deep(.flowchart tspan) { fill: var(--vp-c-text-1) !important }
.diagram :deep(.flowchart .edgeLabel rect) { fill: var(--vp-c-bg-soft) !important }
.diagram :deep(.flowchart .flowchart-link) {
    stroke: var(--vp-c-brand-1) !important;
    stroke-width: 1.8px !important;
}
.diagram :deep(.flowchart marker[id$="-pointEnd"]) { overflow: visible }
.diagram :deep(.flowchart marker[id$="-pointEnd"] path) {
    d: path("M-7 -3 L4 5 -7 13");
    fill: none !important;
    stroke: var(--vp-c-brand-1) !important;
    stroke-width: 2.5px !important;
    stroke-linecap: round;
    stroke-linejoin: round;
}
.diagram pre { margin: 0; white-space: pre-wrap; overflow-wrap: anywhere }
@container (max-width: 600px) {
    .diagram { padding: 14px 6px }
}
</style>
