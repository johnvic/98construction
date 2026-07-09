<script setup lang="ts">
import { stats } from '@/data/stats'
import CountUp from '@/components/shared/CountUp.vue'
import HazardStripe from '@/components/shared/HazardStripe.vue'
import { usePrefersReducedMotion } from '@/composables/usePrefersReducedMotion'

const { reduced } = usePrefersReducedMotion()
</script>

<template>
  <section class="relative bg-brand-black py-16 md:py-20" aria-label="Company statistics">
    <HazardStripe class="absolute inset-x-0 top-0" height="h-1" subtle />
    <div
      class="section-container grid grid-cols-1 gap-8 sm:grid-cols-3"
      v-motion
      :initial="reduced ? undefined : { opacity: 0, y: 20 }"
      :visibleOnce="reduced ? undefined : { opacity: 1, y: 0, transition: { duration: 500 } }"
    >
      <div
        v-for="stat in stats"
        :key="stat.id"
        class="border-l border-brand-orange/50 pl-5"
      >
        <p class="text-display text-4xl text-brand-orange md:text-5xl">
          <CountUp :value="stat.value" :suffix="stat.suffix" />
        </p>
        <p class="mt-2 text-sm uppercase tracking-wider text-brand-gray">
          {{ stat.label }}
        </p>
      </div>
    </div>
  </section>
</template>
