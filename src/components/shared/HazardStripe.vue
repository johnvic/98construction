<script setup lang="ts">
withDefaults(
  defineProps<{
    height?: string
    subtle?: boolean
  }>(),
  {
    height: 'h-1.5',
    subtle: false,
  },
)
</script>

<template>
  <div
    :class="[height, 'w-full', subtle ? 'hazard-stripe-subtle' : 'hazard-stripe']"
    aria-hidden="true"
  />
</template>
