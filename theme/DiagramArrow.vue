<template>
    <div class="connector">
        <slot />
        <svg viewBox="0 0 60 24" preserveAspectRatio="none" aria-hidden="true">
            <path d="M6 12H54M45 5L54 12 45 19" />
        </svg>
    </div>
</template>

<style scoped>
.connector { display: grid; justify-items: center; width: 10%; white-space: nowrap; font-size: .85em }
svg { width: 100%; height: 24px; max-width: 88px }
path {
    fill: none;
    stroke: currentColor;
    stroke-width: 2;
    stroke-linecap: round;
    stroke-linejoin: round;
    vector-effect: non-scaling-stroke;
}
@container (max-width: 600px) {
    .connector { display: flex; align-items: center; width: auto }
    svg { width: 42px; height: 20px; margin-block: 11px; transform: rotate(90deg) }
}
</style>
