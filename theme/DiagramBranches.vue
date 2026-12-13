<template>
    <svg class="fork" viewBox="0 0 80 131" preserveAspectRatio="none" aria-hidden="true">
        <path d="M6 65.5H17C54 65.5 18 10 55 10H74M17 65.5C54 65.5 18 121 55 121H74" />
        <path d="M65 3L74 10 65 17M65 114L74 121 65 128" />
    </svg>
    <svg class="fork vertical" viewBox="0 0 160 48" preserveAspectRatio="none" aria-hidden="true">
        <path d="M80 5V10Q80 22 68 22H14Q2 22 2 34V43M80 10Q80 22 92 22H146Q158 22 158 34V43" />
        <path d="M-4 35L2 43 8 35M152 35L158 43 164 35" />
    </svg>
    <div class="branches"><slot /></div>
</template>

<style scoped>
.fork {
    width: 12%;
    height: 131px;
    fill: none;
    stroke: currentColor;
    stroke-linecap: round;
    stroke-linejoin: round;
    overflow: visible;
}
.fork path { vector-effect: non-scaling-stroke; stroke-width: 2 }
.vertical { display: none }
.branches { display: grid; gap: 16px; flex: 1.55 }
@container (max-width: 600px) {
    .fork { display: none }
    .vertical { display: block; width: 52%; height: 48px }
    .branches { width: 100%; grid-template-columns: 1fr 1fr; gap: 8px }
}
</style>
