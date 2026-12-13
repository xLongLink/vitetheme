<template>
    <svg viewBox="0 0 320 300" width="320" height="300" aria-hidden="true">
        <defs>
            <linearGradient id="face" x2=".65" y2="1">
                <stop stop-color="white" />
                <stop offset=".34" stop-color="currentColor" />
                <stop offset="1" stop-color="var(--vp-c-brand-3)" />
            </linearGradient>
            <linearGradient id="edge" x2=".85" y2="1">
                <stop stop-color="currentColor" />
                <stop offset=".5" stop-color="var(--vp-c-brand-3)" />
                <stop offset="1" stop-color="black" />
            </linearGradient>
            <linearGradient id="rim" x2="0" y2="1">
                <stop stop-color="white" stop-opacity=".9" />
                <stop offset=".58" stop-color="white" stop-opacity=".12" />
                <stop offset="1" stop-color="white" stop-opacity=".55" />
            </linearGradient>
            <filter id="blur" x="-50%" y="-150%" width="200%" height="400%">
                <feGaussianBlur stdDeviation="9" />
            </filter>
        </defs>
        <ellipse cx="160" cy="267" rx="72" ry="10" fill="var(--vp-c-brand-3)" opacity=".38" filter="url(#blur)" />
        <g stroke-linejoin="round">
            <path fill="url(#edge)" d="M93 30l18 20 96 208-18-20zM184 30l18 20-34 74-18-20z" />
            <path fill="url(#edge)" d="M111 238h78l96-208 18 20-96 208h-78z" />
            <path fill="url(#face)" stroke="url(#rim)" stroke-width="1.5" d="M15 30h78l96 208h-78zM116 30h68l-34 74z" />
            <path fill="url(#face)" stroke="url(#rim)" stroke-width="1.5" d="M111 238 207 30h78l-96 208z" />
            <path fill="white" opacity=".16" d="M111 238 207 30h78l-96 208z" />
            <path fill="url(#edge)" opacity=".65" d="M111 238h78l-39-84.5z" />
            <path fill="black" opacity=".22" d="M111 238h78l18 20h-78z" />
        </g>
    </svg>
</template>
