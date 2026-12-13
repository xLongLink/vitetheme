<script setup lang="ts">
import '@fontsource/caveat/latin-600.css';
</script>

<template>
    <div class="diagram">
        <div class="steps"><slot /></div>
        <div v-if="$slots.summary" class="summary"><slot name="summary" /></div>
    </div>
</template>

<style scoped>
.diagram {
    padding: 20px 4%;
    border-radius: 12px;
    background: radial-gradient(ellipse at 20% 0%, #345c941a, transparent 55%),
        radial-gradient(ellipse at 95% 90%, #20877618, transparent 50%), #090c0e;
    box-shadow: 0 6px 18px #0003;
    color: #f6f7f9;
    font: 600 clamp(21px, 3.3cqw, 27px)/1.1 Caveat, cursive;
}
.steps { display: flex; align-items: center }
.summary {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 8px;
    margin-top: 18px;
    font-size: .9em;
    text-align: center;
}
.summary :deep(svg) { color: #74e7d4 }
@container (max-width: 600px) {
    .diagram { padding: 14px 10px }
    .steps { flex-direction: column }
}
</style>
