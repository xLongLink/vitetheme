<script setup lang="ts">
defineProps<{ caption?: string }>();
</script>

<template>
    <figure class="principle-visual">
        <figcaption v-if="caption">{{ caption }}</figcaption>
        <div class="surface"><slot /></div>
    </figure>
</template>

<style scoped>
.principle-visual {
    margin-block: 32px;
    padding: clamp(16px, 4vw, 28px);
    border-radius: 18px;
    background: var(--engine-preview-background);
}
figcaption {
    width: fit-content;
    margin: 0 auto 20px;
    padding: 6px 14px;
    border-radius: 24px;
    background: #162332b3;
    color: white;
    font-size: 13px;
    text-align: center;
}
.surface {
    padding: clamp(16px, 3vw, 24px);
    border-radius: 12px;
    background: var(--vp-c-bg-elv);
    box-shadow: 0 8px 22px #0003;
}
.surface > :deep(:first-child) { margin-top: 0 }
.surface > :deep(:last-child) { margin-bottom: 0 }
</style>
