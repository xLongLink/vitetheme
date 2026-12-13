<template>
    <svg class="contours" viewBox="0 0 1536 900" preserveAspectRatio="none" aria-hidden="true" fill="none">
        <defs>
            <pattern id="dots" width="28" height="28" patternUnits="userSpaceOnUse">
                <circle cx="2" cy="2" r="1" fill="currentColor" opacity=".23" />
            </pattern>
            <linearGradient id="thread">
                <stop stop-color="currentColor" stop-opacity=".25" />
                <stop offset=".42" stop-color="currentColor" stop-opacity=".04" />
                <stop offset=".76" stop-color="currentColor" stop-opacity=".45" />
                <stop offset="1" stop-color="currentColor" stop-opacity=".14" />
            </linearGradient>
        </defs>
        <rect width="100%" height="100%" fill="url(#dots)" />
        <g stroke="url(#thread)">
            <path v-for="i in 36" :key="i" pathLength="100"
                :d="`M-20 ${350 + i * 9} C320 ${680 + i * 6} 570 ${660 - i * 10} 875 ${335 + i * 4}
                    S1170 ${60 - i * 5} 1560 ${230 + i * 9}`" />
        </g>
    </svg>
</template>

<style scoped>
.contours {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    z-index: -1;
    pointer-events: none;
    color: var(--vp-c-brand-1);
    mask-image: radial-gradient(ellipse 34% 28% at 30% 30%, #0001, black);
}
@media (prefers-reduced-motion: no-preference) {
    path:nth-child(9n) {
        stroke: currentColor;
        stroke-dasharray: 4 96;
        filter: drop-shadow(0 0 4px currentColor);
        animation: trace 16s linear infinite;
    }
    path:nth-child(18n) { animation-delay: -8s }
}
@keyframes trace { to { stroke-dashoffset: -100 } }
@media (max-width: 640px) {
    .contours { opacity: .45; height: 700px }
}
</style>
