<script setup lang="ts">
defineProps<{ caption?: string }>();
</script>

<template>
    <figure class="principle-visual" :class="{ visual: $slots.visual }">
        <div class="frame">
            <slot name="visual">
                <div class="surface"><slot /></div>
            </slot>
        </div>
        <figcaption v-if="caption">{{ caption }}</figcaption>
    </figure>
</template>

<style scoped>
.principle-visual { margin-block: 32px }
.principle-visual.visual { margin-block: 24px }
.visual .frame { padding: 16px clamp(10px, 2cqw, 18px) }
.frame {
    padding: clamp(16px, 4vw, 28px);
    border-radius: 18px;
    background: var(--engine-preview-background);
}
figcaption {
    margin-top: 10px;
    color: var(--vp-c-text-2);
    font-size: 13px;
    line-height: 1.5;
    text-align: center;
    text-wrap: balance;
}
@media (max-width: 640px) {
    .frame { padding: 14px }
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
