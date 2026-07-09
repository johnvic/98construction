<script setup lang="ts">
import SiteHeader from '@/components/layout/SiteHeader.vue'
import SiteFooter from '@/components/layout/SiteFooter.vue'
import HeroSection from '@/components/sections/HeroSection.vue'
import AboutSection from '@/components/sections/AboutSection.vue'
import ServicesSection from '@/components/sections/ServicesSection.vue'
import StatsSection from '@/components/sections/StatsSection.vue'
import ProjectsSection from '@/components/sections/ProjectsSection.vue'
import WhyUsSection from '@/components/sections/WhyUsSection.vue'
import ContactSection from '@/components/sections/ContactSection.vue'
</script>

<template>
  <div class="min-h-svh overflow-x-hidden">
    <SiteHeader />
    <main>
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <StatsSection />
      <ProjectsSection />
      <WhyUsSection />
      <ContactSection />
    </main>
    <SiteFooter />
  </div>
</template>
