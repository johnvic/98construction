<script setup lang="ts">
import type { Project } from '@/data/projects'
import Badge from '@/components/ui/Badge.vue'

defineProps<{
  project: Project
}>()

defineEmits<{
  select: []
}>()
</script>

<template>
  <button
    type="button"
    class="group w-full overflow-hidden rounded-lg border border-white/10 bg-brand-black-elevated text-left transition duration-300 hover:-translate-y-1 hover:border-brand-orange/60 hover:shadow-[0_0_0_1px_rgb(253_115_8_/_0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
    @click="$emit('select')"
  >
    <div class="aspect-[4/3] overflow-hidden">
      <img
        :src="project.image"
        :alt="project.title"
        class="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        loading="lazy"
      />
    </div>
    <div class="p-4">
      <div class="flex items-center justify-between gap-2">
        <Badge variant="orange">{{ project.category }}</Badge>
        <span class="text-xs text-brand-gray">{{ project.year }}</span>
      </div>
      <h3 class="text-display mt-3 text-lg text-brand-white">{{ project.title }}</h3>
      <p class="mt-1 text-sm text-brand-gray">{{ project.location }}</p>
    </div>
  </button>
</template>
