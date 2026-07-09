<script setup lang="ts">
import { DialogRoot, DialogPortal, DialogOverlay, DialogContent, DialogTitle, DialogDescription, DialogClose } from 'radix-vue'
import { X } from 'lucide-vue-next'
import { cn } from '@/lib/utils'

const open = defineModel<boolean>('open', { default: false })

defineProps<{
  title?: string
  description?: string
  class?: string
}>()
</script>

<template>
  <DialogRoot v-model:open="open">
    <DialogPortal>
      <DialogOverlay
        class="fixed inset-0 z-50 bg-black/80 data-[state=open]:animate-in data-[state=closed]:animate-out"
      />
      <DialogContent
        :class="
          cn(
            'fixed left-1/2 top-1/2 z-50 w-[min(92vw,56rem)] -translate-x-1/2 -translate-y-1/2 rounded-lg border border-white/10 bg-brand-black-elevated p-0 shadow-2xl focus:outline-none',
            $props.class,
          )
        "
      >
        <div class="flex items-start justify-between gap-4 border-b border-white/10 px-5 py-4">
          <div>
            <DialogTitle v-if="title" class="text-display text-xl text-brand-white">
              {{ title }}
            </DialogTitle>
            <DialogDescription v-if="description" class="mt-1 text-sm text-brand-gray">
              {{ description }}
            </DialogDescription>
          </div>
          <DialogClose
            class="inline-flex size-11 items-center justify-center rounded-md text-brand-gray transition hover:bg-white/5 hover:text-brand-white"
            aria-label="Close"
          >
            <X class="size-5" />
          </DialogClose>
        </div>
        <div class="p-5">
          <slot />
        </div>
      </DialogContent>
    </DialogPortal>
  </DialogRoot>
</template>
