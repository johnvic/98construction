<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from '@/lib/utils'

withDefaults(
  defineProps<{
    class?: HTMLAttributes['class']
    variant?: 'default' | 'outline' | 'orange'
  }>(),
  { variant: 'default' },
)
</script>

<template>
  <span
    :class="
      cn(
        'inline-flex items-center rounded-md px-2.5 py-0.5 text-xs font-medium uppercase tracking-wider',
        variant === 'default' && 'bg-brand-black text-brand-gray',
        variant === 'outline' && 'border border-white/15 text-brand-gray',
        variant === 'orange' && 'bg-brand-orange/15 text-brand-orange',
        $props.class,
      )
    "
  >
    <slot />
  </span>
</template>
