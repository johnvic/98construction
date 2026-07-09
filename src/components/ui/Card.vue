<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from '@/lib/utils'

defineProps<{
  class?: HTMLAttributes['class']
}>()
</script>

<template>
  <div
    :class="
      cn(
        'rounded-lg border border-white/10 bg-brand-black-elevated text-brand-white shadow-sm',
        $props.class,
      )
    "
  >
    <slot />
  </div>
</template>
