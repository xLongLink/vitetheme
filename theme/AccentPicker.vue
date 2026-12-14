<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { useData } from 'vitepress';
import { accents, type Accent } from './accents';
import type { ThemeConfig } from './config.js';

const { site, theme } = useData<ThemeConfig>();
const key = `vitetheme:accent:${site.value.base}`;
const selected = ref<Accent>(theme.value.defaultAccent ?? 'Purple');

onMounted(() => {
    try {
        const saved = localStorage.getItem(key);
        selected.value = saved === 'Teal' ? 'Blue' : accents.find(accent => accent === saved) ?? selected.value;
    } catch {
        // Storage may be disabled.
    }
});

function select(accent: Accent) {
    selected.value = accent;
    try {
        localStorage.setItem(key, accent);
    } catch {
        // Keep the selection for this page.
    }
}
</script>

<template>
    <div class="accents" role="radiogroup" aria-label="Accent color">
        <label v-for="accent in accents" :key="accent" :title="accent">
            <input type="radio" name="vitetheme-accent" :value="accent" :aria-label="accent"
                :checked="selected === accent" @change="select(accent)" />
        </label>
    </div>
</template>

<style scoped>
.accents {
    display: flex;
    margin-inline: 8px;
    padding: 0 4px;
    border-radius: 24px;
    background: var(--vp-c-bg-alt);
}
label { display: grid; place-items: center; width: 28px; height: 40px; cursor: pointer }
input {
    appearance: none;
    width: 14px;
    height: 14px;
    border-radius: 50%;
    cursor: pointer;
}
input[value="Purple"] { background: var(--accent-purple) }
input[value="Blue"] { background: var(--accent-blue) }
input[value="Emerald"] { background: var(--accent-emerald) }
input[value="Slate"] { background: var(--accent-slate) }
input:checked { box-shadow: 0 0 0 2px var(--vp-c-bg-alt), 0 0 0 3px var(--vp-c-text-1) }
input:focus-visible { outline: 2px solid var(--vp-c-text-1); outline-offset: 4px }
@media (max-width: 480px) {
    .accents { margin-inline: 2px }
    label { width: 24px }
}
</style>
