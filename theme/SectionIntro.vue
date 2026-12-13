<script setup lang="ts">
import { computed } from 'vue';
import { useData } from 'vitepress';
import { useLayout } from 'vitepress/theme-without-fonts';

const { page } = useData();
const { sidebarGroups } = useLayout();

function normalize(path: string) {
    return path.replace(/\.(md|html)$/, '').replace(/\/index$/, '/');
}

const chapter = computed(() => {
    const path = normalize(`/${page.value.relativePath}`);
    for (const group of sidebarGroups.value) {
        const item = group.items?.find(item => item.link && normalize(item.link) === path);
        if (!item) continue;
        const icon = 'chapterIcon' in item && typeof item.chapterIcon === 'string' ? item.chapterIcon : undefined;
        if (group.text || icon) return { label: group.text, icon };
    }
});
</script>

<template>
    <header v-if="chapter" class="intro section-intro">
        <div class="section-label">
            <span v-if="chapter.icon" v-html="chapter.icon" />
            {{ chapter.label }}
        </div>
        <slot />
    </header>
    <slot v-else />
</template>
