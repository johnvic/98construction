<script setup lang="ts">
import type { Project } from '@/data/projects'
import Dialog from '@/components/ui/Dialog.vue'
import Badge from '@/components/ui/Badge.vue'

const open = defineModel<boolean>('open', { default: false })

defineProps<{
  project: Project | null
}>()
</script>

<template>
  <Dialog
    v-model:open="open"
    :title="project?.title"
    :description="project ? `${project.location} · ${project.year}` : undefined"
  >
    <div v-if="project" class="grid gap-5 md:grid-cols-2">
      <img
        :src="project.image"
        :alt="project.title"
        class="aspect-[4/3] w-full rounded-md object-cover"
      />
      <div>
        <Badge variant="orange">{{ project.category }}</Badge>
        <p class="mt-4 text-brand-gray">{{ project.description }}</p>
      </div>
    </div>
  </Dialog>
</template>
