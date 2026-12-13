<script setup lang="ts">
import { computed } from 'vue';
import { useData, type DefaultTheme } from 'vitepress';

defineProps<{ label?: string }>();
const { frontmatter, page, theme } = useData<DefaultTheme.Config>();
const chapter = computed(() => {
    const sidebar = theme.value.sidebar;
    if (!frontmatter.value.chapter || !Array.isArray(sidebar)) return;
    const path = `/${page.value.relativePath}`.replace(/\/index\.md$/, '/').replace(/\.md$/, '');
    for (const group of sidebar) {
        const item = group.items?.find(item => item.link === path);
        if (item) return { label: group.text, icon: 'chapterIcon' in item ? item.chapterIcon : undefined };
    }
});
const chapterLabel = computed(() => typeof frontmatter.value.chapter === 'string' ? frontmatter.value.chapter : chapter.value?.label);
</script>

<template>
    <header class="intro section-intro">
        <div v-if="label || chapterLabel" class="section-label">
            <slot name="icon"><span v-if="chapter?.icon" v-html="chapter.icon" /></slot>
            {{ label || chapterLabel }}
        </div>
        <slot />
    </header>
</template>
