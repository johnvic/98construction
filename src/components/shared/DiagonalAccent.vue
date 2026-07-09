<script setup lang="ts">
import { usePrefersReducedMotion } from '@/composables/usePrefersReducedMotion'

const { reduced } = usePrefersReducedMotion()
</script>

<template>
  <div class="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
    <div
      class="absolute -right-8 top-1/4 h-[120%] w-px origin-top bg-brand-orange/80"
      :class="reduced ? '' : 'animate-[fade-up_1.2s_ease-out_0.4s_both]'"
      :style="{ transform: 'rotate(-28deg)' }"
    />
  </div>
</template>
