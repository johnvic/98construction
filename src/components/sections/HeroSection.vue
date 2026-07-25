<script setup lang="ts">
import { company } from '@/data/company'
import Button from '@/components/ui/Button.vue'
import DiagonalAccent from '@/components/shared/DiagonalAccent.vue'
import { useSmoothScroll } from '@/composables/useSmoothScroll'
import { usePrefersReducedMotion } from '@/composables/usePrefersReducedMotion'

const { scrollToHash } = useSmoothScroll()
const { reduced } = usePrefersReducedMotion()
</script>

<template>
  <section id="top" class="relative flex min-h-[100svh] items-end overflow-hidden pb-16 pt-28 md:items-center md:pb-24 md:pt-32">
    <div class="absolute inset-0">
      <img
        src="/images/hero.jpg"
        alt="Completed hillside construction project by 9/8 Construction"
        class="h-full w-full object-cover"
        fetchpriority="high"
      />
      <div class="absolute inset-0 bg-gradient-to-r from-brand-black via-brand-black/85 to-brand-black/45" />
      <div class="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-brand-black/50" />
      <div class="grain-overlay absolute inset-0" />
    </div>

    <DiagonalAccent />

    <div class="section-container relative z-10 w-full">
      <p
        class="text-label"
        v-motion
        :initial="reduced ? undefined : { opacity: 0, y: 16 }"
        :enter="reduced ? undefined : { opacity: 1, y: 0, transition: { delay: 100 } }"
      >
        {{ company.tagline }}
      </p>
      <h1
        class="text-display mt-4 max-w-4xl text-4xl leading-[1.05] text-brand-white sm:text-5xl md:text-6xl lg:text-7xl"
        v-motion
        :initial="reduced ? undefined : { opacity: 0, y: 24 }"
        :enter="reduced ? undefined : { opacity: 1, y: 0, transition: { delay: 220 } }"
      >
        {{ company.hero.headline }}
      </h1>
      <p
        class="mt-5 max-w-2xl text-base text-brand-gray md:text-lg"
        v-motion
        :initial="reduced ? undefined : { opacity: 0, y: 20 }"
        :enter="reduced ? undefined : { opacity: 1, y: 0, transition: { delay: 360 } }"
      >
        {{ company.hero.subheadline }}
      </p>
      <div
        class="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
        v-motion
        :initial="reduced ? undefined : { opacity: 0, y: 16 }"
        :enter="reduced ? undefined : { opacity: 1, y: 0, transition: { delay: 500 } }"
      >
        <Button size="lg" href="#projects" @click.prevent="scrollToHash('#projects')">
          {{ company.hero.primaryCta }}
        </Button>
        <Button
          size="lg"
          variant="outline"
          href="#contact"
          @click.prevent="scrollToHash('#contact')"
        >
          {{ company.hero.secondaryCta }}
        </Button>
      </div>
    </div>
  </section>
</template>
