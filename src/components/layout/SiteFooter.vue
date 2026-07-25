<script setup lang="ts">
import { company } from '@/data/company'
import HazardStripe from '@/components/shared/HazardStripe.vue'
import { useSmoothScroll } from '@/composables/useSmoothScroll'

const { scrollToHash } = useSmoothScroll()
</script>

<template>
  <footer class="bg-brand-black">
    <HazardStripe height="h-1" />
    <div class="section-container py-12 md:py-16">
      <div class="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
        <div class="max-w-sm">
          <img
            src="/logo-white.png"
            alt="9/8 Construction"
            class="h-12 w-auto object-contain"
            width="180"
            height="70"
          />
          <p class="mt-4 text-xs uppercase tracking-[0.2em] text-brand-white/70">
            {{ company.tagline }}
          </p>
        </div>

        <nav class="flex flex-wrap gap-x-6 gap-y-3" aria-label="Footer">
          <a
            v-for="item in company.nav"
            :key="item.href"
            :href="item.href"
            class="min-h-11 text-sm font-semibold uppercase tracking-wider text-brand-white/85 transition hover:text-brand-orange"
            @click.prevent="scrollToHash(item.href)"
          >
            {{ item.label }}
          </a>
        </nav>
      </div>

      <div class="mt-10 border-t border-white/15 pt-6">
        <p class="text-sm text-brand-white/65">{{ company.copyright }}</p>
      </div>
    </div>
  </footer>
</template>
