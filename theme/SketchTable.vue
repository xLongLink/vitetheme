<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue';
import rough from 'roughjs';
import '@fontsource/caveat/latin-600.css';

const sheet = ref<HTMLDivElement>();
const drawing = ref<SVGSVGElement>();
let observer: ResizeObserver;

onMounted(() => {
    const table = sheet.value!.querySelector('table')!;
    const svg = drawing.value!;
    const pen = rough.svg(svg);
    const pencil = 'color-mix(in srgb, var(--vp-c-text-2) 50%, transparent)';

    function draw() {
        const { width, top } = table.getBoundingClientRect();
        if (!width) return;
        const headerHeight = table.rows[0].getBoundingClientRect().height;
        svg.replaceChildren(
            pen.line(0, headerHeight, width, headerHeight, {
                seed: 43, stroke: pencil, strokeWidth: 1.5, roughness: 1, bowing: 1.2
            })
        );
        for (const row of Array.from(table.rows).slice(2)) {
            const y = row.getBoundingClientRect().top - top;
            const double = row.classList.contains('rule-double');
            const stroke = double || row.classList.contains('rule-single') ? 'var(--vp-c-text-2)' : pencil;
            for (const offset of double ? [-2, 2] : [0]) {
                svg.append(pen.line(0, y + offset, width, y + offset, {
                    seed: 50 + row.rowIndex + offset, stroke, roughness: 1, bowing: 1.2, disableMultiStroke: true
                }));
            }
        }
    }

    observer = new ResizeObserver(draw);
    for (const row of table.rows) observer.observe(row);
});

onUnmounted(() => observer.disconnect());
</script>

<template>
    <div class="sketch-table">
        <div ref="sheet" class="sheet">
            <svg ref="drawing" aria-hidden="true" />
            <slot />
        </div>
    </div>
</template>

<style scoped>
.sketch-table {
    margin: 24px calc(50% - 50cqw - 4px);
    padding: 4px;
    overflow-x: auto;
}
.sheet { position: relative; min-width: 100%; width: min-content; background: var(--vp-c-bg-soft); border-radius: 10px }
svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; pointer-events: none }
.sheet :deep(table) { position: relative; display: table; width: 100%; margin: 0; clip-path: inset(0 round 10px) }
.sheet :deep(:is(th, td, tr, tr:nth-child(even))) {
    background: transparent;
    border: 0;
}
.sheet :deep(:is(th, td)) {
    padding: 11px clamp(12px, 2.4cqw, 20px);
    font: 600 clamp(21px, 3cqw, 24px)/1.25 Caveat, cursive;
    color: var(--vp-c-text-1);
    white-space: normal;
    overflow-wrap: anywhere;
}
.sheet :deep(th:first-child:nth-last-child(2)) { width: 40% }
.sheet :deep(:is(th, td)[style*="text-align:right"]) { white-space: nowrap }
.sheet :deep(th:first-child) { min-width: 6em }
.sheet :deep(th) { font-size: clamp(23px, 3.5cqw, 28px) }
.sheet :deep(code) { font: inherit; color: inherit; background: transparent; padding: 0; white-space: inherit }
.sheet :deep(tbody tr:hover) { background: color-mix(in srgb, var(--vp-c-brand-1) 6%, transparent) }
</style>
