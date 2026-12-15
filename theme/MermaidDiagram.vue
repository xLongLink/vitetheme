<script setup lang="ts">
import { nextTick, onMounted, ref, useId, watch } from 'vue';
import Principle from './Principle.vue';

const props = defineProps<{ source: string }>();
const id = `diagram-${useId()}`;
const svg = ref('');
const diagram = ref<HTMLDivElement>();
const failed = ref(false);

function alignArrowheads(root: HTMLDivElement) {
    for (const edge of root.querySelectorAll<SVGPathElement>('.flowchart-link[data-look="handDrawn"][marker-end]')) {
        const length = edge.getTotalLength();
        if (!length) continue;
        // Orient the marker along the last 8px rather than the final pen wobble.
        const start = edge.getPointAtLength(Math.max(0, length - 8));
        const end = edge.getPointAtLength(length);
        edge.setAttribute('d', `${edge.getAttribute('d')} l${(end.x - start.x) / 16} ${(end.y - start.y) / 16}`);
    }
}

onMounted(() => {
    watch(() => props.source, async (source, _, onCleanup) => {
        let active = true;
        onCleanup(() => { active = false });
        svg.value = '';
        failed.value = false;
        try {
            const { default: mermaid } = await import('./mermaid');
            await document.fonts.load('600 24px Caveat');
            if (!active) return;
            const result = await mermaid.render(id, source);
            if (!active) return;
            svg.value = result.svg;
            await nextTick();
            if (active && diagram.value) alignArrowheads(diagram.value);
        } catch (error) {
            if (!active) return;
            failed.value = true;
            console.error('Could not render Mermaid diagram', error);
        }
    }, { immediate: true });
});
</script>

<template>
    <Principle>
        <template #visual>
            <div ref="diagram" class="diagram" :aria-busy="!svg && !failed">
                <div v-if="svg" v-html="svg" />
                <pre v-else-if="failed">{{ source }}</pre>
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
.diagram[aria-busy="true"] { min-height: 12rem }
.diagram :deep(svg) { display: block; margin-inline: auto; height: auto }
.diagram :deep(svg.flowchart) { max-width: 650px !important }
.diagram :deep(.flowchart .label .row + .row tspan) { font-size: .88em }
.diagram :deep(.flowchart .rough-node) {
    --card-color: var(--vp-c-text-2);
}
.diagram :deep(.flowchart .rough-node:is(.output, .primary)) {
    --card-color: var(--vp-c-brand-1);
}
.diagram :deep(.flowchart .rough-node.primary :is(text, tspan)) { fill: var(--card-color) !important }
.diagram :deep(.flowchart .rough-node .label-container path:last-child) { stroke: var(--card-color) }
.diagram :deep(.flowchart text), .diagram :deep(.flowchart tspan) { fill: var(--vp-c-text-1) !important }
.diagram :deep(.flowchart .edgeLabel rect) { fill: var(--vp-c-bg-soft) !important }
.diagram :deep(.flowchart .edgeLabel text) { translate: 10px -19px }
.diagram :deep(.flowchart .flowchart-link) {
    stroke: var(--vp-c-text-2) !important;
    stroke-width: 1.8px !important;
}
.diagram :deep(.flowchart marker[id$="-pointEnd"]) { overflow: visible }
.diagram :deep(.flowchart marker[id$="-pointEnd"] path) {
    d: path("M-7 -3 L4 5 -7 13");
    fill: none !important;
    stroke: var(--vp-c-text-2) !important;
    stroke-width: 2.5px !important;
    stroke-linecap: round;
    stroke-linejoin: round;
}
.diagram pre { margin: 0; white-space: pre-wrap; overflow-wrap: anywhere }
@container (max-width: 600px) {
    .diagram { padding: 14px 6px }
}
</style>
