<template>
    <div class="node"><slot /></div>
</template>

<style scoped>
.node {
    flex: 1;
    overflow-wrap: anywhere;
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 8px;
    min-height: 120px;
    padding: 12px 4px;
    border: 1.5px solid;
    border-radius: 15px 12px 16px 11px;
    color: #9bbdff;
    background: linear-gradient(145deg, color-mix(in srgb, currentColor 10%, #080b10), #090c10 70%);
    box-shadow: inset 0 0 0 1px color-mix(in srgb, currentColor 20%, transparent), 0 4px 12px #0003;
}
.node::before {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: inherit;
    background: repeating-linear-gradient(135deg, currentColor 0 1px, transparent 1px 4px);
    mask-image: linear-gradient(135deg, black, transparent 36% 72%, black);
    opacity: .16;
    pointer-events: none;
}
.node :deep(svg) {
    width: 1.9em;
    height: 1.9em;
    color: #fafafa;
    stroke-width: 1.2;
    transform: rotate(-4deg);
}
.branches .node { flex-direction: row; gap: 6%; min-height: 95px }
.branches .node, .node:last-child { color: #74e7d4 }
.branches .node :deep(svg) { width: 1.5em; height: 1.5em }
.node :deep(span) { display: block; font-size: .85em; color: white }
.node :deep(strong) { font: 500 1em var(--vp-font-family-mono); color: white }
@container (max-width: 600px) {
    .node { min-height: 62px; padding: 10px 14px; width: 100%; gap: 4px }
    .node :deep(svg) { width: 30px; height: 30px }
    .branches .node { flex-direction: column; padding: 8px 2px; gap: 4px; text-align: center }
}
</style>
