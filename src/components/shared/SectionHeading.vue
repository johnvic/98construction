<script setup lang="ts">
defineProps<{
  label: string
  headline: string
  intro?: string
  align?: 'left' | 'center'
}>()
</script>

<template>
  <div :class="align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'">
    <p class="text-label">{{ label }}</p>
    <h2 class="text-display mt-3 text-3xl text-brand-white md:text-4xl lg:text-5xl">
      {{ headline }}
    </h2>
    <p v-if="intro" class="mt-4 text-base text-brand-gray md:text-lg">
      {{ intro }}
    </p>
  </div>
</template>
