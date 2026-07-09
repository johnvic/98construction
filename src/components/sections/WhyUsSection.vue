<script setup lang="ts">
import { Users, Clock, Shield, Star, type LucideIcon } from 'lucide-vue-next'
import { company } from '@/data/company'
import SectionHeading from '@/components/shared/SectionHeading.vue'
import { usePrefersReducedMotion } from '@/composables/usePrefersReducedMotion'

const { reduced } = usePrefersReducedMotion()

const icons: Record<string, LucideIcon> = {
  Users,
  Clock,
  Shield,
  Star,
}
</script>

<template>
  <section id="why-us" class="bg-brand-black-elevated py-20 md:py-28">
    <div class="section-container">
      <SectionHeading
        :label="company.whyUs.label"
        :headline="company.whyUs.headline"
        align="center"
      />

      <div
        class="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4"
        v-motion
        :initial="reduced ? undefined : { opacity: 0, y: 28 }"
        :visibleOnce="reduced ? undefined : { opacity: 1, y: 0, transition: { duration: 600 } }"
      >
        <div
          v-for="pillar in company.whyUs.pillars"
          :key="pillar.id"
          class="text-center sm:text-left"
        >
          <div
            class="mx-auto mb-4 flex size-12 items-center justify-center rounded-md bg-brand-orange/10 text-brand-orange sm:mx-0"
          >
            <component :is="icons[pillar.icon]" class="size-6" />
          </div>
          <h3 class="text-display text-xl text-brand-white">{{ pillar.title }}</h3>
          <p class="mt-2 text-sm text-brand-gray md:text-base">{{ pillar.description }}</p>
        </div>
      </div>
    </div>
  </section>
</template>
