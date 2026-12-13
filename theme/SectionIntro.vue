<script setup lang="ts">
defineProps<{ label?: string }>();
</script>

<template>
    <header class="intro section-intro">
        <div v-if="label" class="section-label"><slot name="icon" />{{ label }}</div>
        <slot />
    </header>
</template>
