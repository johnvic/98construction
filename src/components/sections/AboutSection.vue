<script setup lang="ts">
import { company } from '@/data/company'
import SectionHeading from '@/components/shared/SectionHeading.vue'
import { usePrefersReducedMotion } from '@/composables/usePrefersReducedMotion'

const { reduced } = usePrefersReducedMotion()
</script>

<template>
  <section id="about" class="bg-brand-black py-20 md:py-28">
    <div
      class="section-container grid items-center gap-12 lg:grid-cols-2 lg:gap-16"
      v-motion
      :initial="reduced ? undefined : { opacity: 0, y: 28 }"
      :visibleOnce="reduced ? undefined : { opacity: 1, y: 0, transition: { duration: 600 } }"
    >
      <div>
        <SectionHeading
          :label="company.about.label"
          :headline="company.about.headline"
        />
        <p class="mt-6 text-base text-brand-gray md:text-lg">
          {{ company.about.body }}
        </p>
      </div>
      <div class="relative overflow-hidden rounded-lg border border-white/10">
        <img
          src="/images/about-team.jpg"
          alt="9/8 Construction team"
          class="aspect-[16/10] w-full object-cover"
          loading="lazy"
        />
        <div class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand-black/80 to-transparent p-5">
          <p class="text-sm uppercase tracking-[0.15em] text-brand-white/90">
            One team. Design to delivery.
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
