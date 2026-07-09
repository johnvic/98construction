<script setup lang="ts">
import type { ProjectCategory } from '@/data/projects'
import { projectCategories } from '@/data/projects'
import { cn } from '@/lib/utils'

const model = defineModel<ProjectCategory | 'All'>({ required: true })
</script>

<template>
  <div class="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects">
    <button
      v-for="cat in projectCategories"
      :key="cat"
      type="button"
      role="tab"
      :aria-selected="model === cat"
      :class="
        cn(
          'min-h-11 rounded-md px-4 text-sm font-medium uppercase tracking-wider transition',
          model === cat
            ? 'bg-brand-orange text-brand-black'
            : 'border border-white/15 text-brand-gray hover:border-brand-orange hover:text-brand-orange',
        )
      "
      @click="model = cat"
    >
      {{ cat }}
    </button>
  </div>
</template>
