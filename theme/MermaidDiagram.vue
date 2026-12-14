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
    background: radial-gradient(ellipse at 20% 0%, #345c941a, transparent 55%),
        radial-gradient(ellipse at 95% 90%, #20877618, transparent 50%), #090c0e;
    color: #f6f7f9;
    overflow-x: auto;
}
.diagram :deep(svg) { display: block; margin-inline: auto; height: auto }
.diagram :deep(svg.flowchart) { max-width: 650px !important }
.diagram :deep(.flowchart .label .row + .row tspan) { font-size: .88em }
.diagram :deep(.flowchart .output .label-container path:first-child) { stroke: #102321 }
.diagram :deep(.flowchart .output .label-container path:last-child) { stroke: #74e7d4 }
.diagram :deep(.flowchart .flowchart-link) { stroke-width: 1.8px !important }
.diagram :deep(.flowchart marker[id$="-pointEnd"]) { overflow: visible }
.diagram :deep(.flowchart marker[id$="-pointEnd"] path) {
    d: path("M-7 -3 L4 5 -7 13");
    fill: none !important;
    stroke: #f6f7f9 !important;
    stroke-width: 2.5px !important;
    stroke-linecap: round;
    stroke-linejoin: round;
}
.diagram pre { margin: 0; white-space: pre-wrap; overflow-wrap: anywhere }
@container (max-width: 600px) {
    .diagram { padding: 14px 6px }
}
</style>
