<script setup lang="ts">
import {
  DialogRoot,
  DialogPortal,
  DialogOverlay,
  DialogContent,
  DialogTitle,
  DialogDescription,
  DialogClose,
} from 'radix-vue'
import { X } from 'lucide-vue-next'

const open = defineModel<boolean>('open', { default: false })

defineProps<{
  title?: string
  side?: 'left' | 'right'
}>()
</script>

<template>
  <DialogRoot v-model:open="open">
    <DialogPortal>
      <DialogOverlay class="fixed inset-0 z-50 bg-black/70" />
      <DialogContent
        :class="[
          'fixed z-50 flex h-full w-[min(88vw,20rem)] flex-col bg-brand-black border-white/10 p-0 shadow-2xl focus:outline-none',
          side === 'left' ? 'left-0 top-0 border-r' : 'right-0 top-0 border-l',
        ]"
      >
        <div class="flex items-center justify-between border-b border-white/10 px-4 py-3">
          <DialogTitle class="text-display text-lg tracking-wide text-brand-white">
            {{ title ?? 'Menu' }}
          </DialogTitle>
          <DialogDescription class="sr-only">Site navigation</DialogDescription>
          <DialogClose
            class="inline-flex size-11 items-center justify-center rounded-md text-brand-gray hover:text-brand-white"
            aria-label="Close menu"
          >
            <X class="size-5" />
          </DialogClose>
        </div>
        <div class="flex-1 overflow-y-auto p-4">
          <slot />
        </div>
      </DialogContent>
    </DialogPortal>
  </DialogRoot>
</template>
