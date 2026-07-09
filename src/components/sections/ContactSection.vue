<script setup lang="ts">
import { MapPin, Phone, Mail, Globe, Facebook, Instagram, Linkedin } from 'lucide-vue-next'
import { company } from '@/data/company'
import SectionHeading from '@/components/shared/SectionHeading.vue'
import { usePrefersReducedMotion } from '@/composables/usePrefersReducedMotion'

const { reduced } = usePrefersReducedMotion()
const c = company.contact
</script>

<template>
  <section id="contact" class="relative overflow-hidden py-20 md:py-28">
    <div class="absolute inset-0">
      <img
        src="/images/contact-bg.jpg"
        alt=""
        class="h-full w-full object-cover opacity-30"
        loading="lazy"
      />
      <div class="absolute inset-0 bg-brand-black/90" />
    </div>

    <div
      class="section-container relative z-10"
      v-motion
      :initial="reduced ? undefined : { opacity: 0, y: 28 }"
      :visibleOnce="reduced ? undefined : { opacity: 1, y: 0, transition: { duration: 600 } }"
    >
      <SectionHeading :label="c.label" :headline="c.headline" :intro="c.body" />

      <div class="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <a
          :href="`https://maps.google.com/?q=${encodeURIComponent(c.address)}`"
          target="_blank"
          rel="noopener noreferrer"
          class="flex min-h-11 items-start gap-3 rounded-lg border border-white/10 bg-brand-black-elevated/80 p-5 transition hover:border-brand-orange/50"
        >
          <MapPin class="mt-0.5 size-5 shrink-0 text-brand-orange" />
          <div>
            <p class="text-xs uppercase tracking-wider text-brand-gray">Location</p>
            <p class="mt-1 text-brand-white">{{ c.address }}</p>
          </div>
        </a>

        <a
          :href="c.phoneHref"
          class="flex min-h-11 items-start gap-3 rounded-lg border border-white/10 bg-brand-black-elevated/80 p-5 transition hover:border-brand-orange/50"
        >
          <Phone class="mt-0.5 size-5 shrink-0 text-brand-orange" />
          <div>
            <p class="text-xs uppercase tracking-wider text-brand-gray">Phone</p>
            <p class="mt-1 text-brand-white">{{ c.phone }}</p>
          </div>
        </a>

        <a
          :href="c.emailHref"
          class="flex min-h-11 items-start gap-3 rounded-lg border border-white/10 bg-brand-black-elevated/80 p-5 transition hover:border-brand-orange/50"
        >
          <Mail class="mt-0.5 size-5 shrink-0 text-brand-orange" />
          <div>
            <p class="text-xs uppercase tracking-wider text-brand-gray">Email</p>
            <p class="mt-1 break-all text-brand-white">{{ c.email }}</p>
          </div>
        </a>

        <a
          :href="c.website"
          target="_blank"
          rel="noopener noreferrer"
          class="flex min-h-11 items-start gap-3 rounded-lg border border-white/10 bg-brand-black-elevated/80 p-5 transition hover:border-brand-orange/50"
        >
          <Globe class="mt-0.5 size-5 shrink-0 text-brand-orange" />
          <div>
            <p class="text-xs uppercase tracking-wider text-brand-gray">Web</p>
            <p class="mt-1 text-brand-white">{{ c.websiteLabel }}</p>
          </div>
        </a>
      </div>

      <div class="mt-10 flex flex-wrap gap-3">
        <a
          :href="c.social.facebook"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex size-11 items-center justify-center rounded-md border border-white/15 text-brand-gray transition hover:border-brand-orange hover:text-brand-orange"
          aria-label="Facebook"
        >
          <Facebook class="size-5" />
        </a>
        <a
          :href="c.social.instagram"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex size-11 items-center justify-center rounded-md border border-white/15 text-brand-gray transition hover:border-brand-orange hover:text-brand-orange"
          aria-label="Instagram"
        >
          <Instagram class="size-5" />
        </a>
        <a
          :href="c.social.linkedin"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex size-11 items-center justify-center rounded-md border border-white/15 text-brand-gray transition hover:border-brand-orange hover:text-brand-orange"
          aria-label="LinkedIn"
        >
          <Linkedin class="size-5" />
        </a>
      </div>
    </div>
  </section>
</template>
