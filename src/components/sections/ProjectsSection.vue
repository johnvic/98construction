<script setup lang="ts">
import { computed, ref } from 'vue'
import { projects, type Project, type ProjectCategory } from '@/data/projects'
import SectionHeading from '@/components/shared/SectionHeading.vue'
import ProjectCard from '@/components/projects/ProjectCard.vue'
import ProjectFilters from '@/components/projects/ProjectFilters.vue'
import ProjectDialog from '@/components/projects/ProjectDialog.vue'
import { usePrefersReducedMotion } from '@/composables/usePrefersReducedMotion'

const { reduced } = usePrefersReducedMotion()
const filter = ref<ProjectCategory | 'All'>('All')
const selected = ref<Project | null>(null)
const dialogOpen = ref(false)

const filtered = computed(() =>
  filter.value === 'All' ? projects : projects.filter((p) => p.category === filter.value),
)

function openProject(project: Project) {
  selected.value = project
  dialogOpen.value = true
}
</script>

<template>
  <section id="projects" class="bg-brand-black py-20 md:py-28">
    <div class="section-container">
      <SectionHeading
        label="Our Work"
        headline="Projects That Speak for Themselves"
        intro="Every structure we deliver reflects our commitment to precision engineering and clean execution. Browse a selection of our completed work."
      />

      <div class="mt-10">
        <ProjectFilters v-model="filter" />
      </div>

      <div
        class="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        v-motion
        :initial="reduced ? undefined : { opacity: 0, y: 28 }"
        :visibleOnce="reduced ? undefined : { opacity: 1, y: 0, transition: { duration: 600 } }"
      >
        <ProjectCard
          v-for="project in filtered"
          :key="project.id"
          :project="project"
          @select="openProject(project)"
        />
      </div>
    </div>

    <ProjectDialog v-model:open="dialogOpen" :project="selected" />
  </section>
</template>
