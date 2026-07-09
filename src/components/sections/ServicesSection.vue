<script setup lang="ts">
import { PenTool, Ruler, ClipboardList, HardHat, Hammer, type LucideIcon } from 'lucide-vue-next'
import { services, type ServiceIcon } from '@/data/services'
import SectionHeading from '@/components/shared/SectionHeading.vue'
import Card from '@/components/ui/Card.vue'
import CardHeader from '@/components/ui/CardHeader.vue'
import CardTitle from '@/components/ui/CardTitle.vue'
import CardContent from '@/components/ui/CardContent.vue'
import { usePrefersReducedMotion } from '@/composables/usePrefersReducedMotion'

const { reduced } = usePrefersReducedMotion()

const icons: Record<ServiceIcon, LucideIcon> = {
  PenTool,
  Ruler,
  ClipboardList,
  HardHat,
  Hammer,
}
</script>

<template>
  <section id="services" class="bg-brand-black-elevated py-20 md:py-28">
    <div class="section-container">
      <SectionHeading
        label="What We Do"
        headline="Services Built Around Delivery"
        intro="From first concept through final inspection — design, engineering, and construction under one accountable team."
      />

      <div
        class="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        v-motion
        :initial="reduced ? undefined : { opacity: 0, y: 28 }"
        :visibleOnce="reduced ? undefined : { opacity: 1, y: 0, transition: { duration: 600 } }"
      >
        <Card
          v-for="service in services"
          :key="service.id"
          class="transition hover:border-brand-orange/40"
        >
          <CardHeader>
            <div class="mb-3 flex size-11 items-center justify-center rounded-md bg-brand-orange/10 text-brand-orange">
              <component :is="icons[service.icon]" class="size-5" />
            </div>
            <CardTitle>{{ service.title }}</CardTitle>
          </CardHeader>
          <CardContent>
            <p class="text-sm text-brand-gray md:text-base">{{ service.description }}</p>
          </CardContent>
        </Card>
      </div>
    </div>
  </section>
</template>
