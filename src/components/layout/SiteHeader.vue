<script setup lang="ts">
import { ref } from 'vue'
import { useWindowScroll } from '@vueuse/core'
import { Menu } from 'lucide-vue-next'
import { company } from '@/data/company'
import Button from '@/components/ui/Button.vue'
import Sheet from '@/components/ui/Sheet.vue'
import { useSmoothScroll } from '@/composables/useSmoothScroll'
import { cn } from '@/lib/utils'

const { y } = useWindowScroll()
const mobileOpen = ref(false)
const { scrollToHash } = useSmoothScroll()

function onNav(href: string) {
  mobileOpen.value = false
  scrollToHash(href)
}
</script>

<template>
  <header
    :class="
      cn(
        'fixed inset-x-0 top-0 z-40 transition-all duration-300',
        y > 24
          ? 'border-b border-white/10 bg-brand-black/90 backdrop-blur-md'
          : 'bg-transparent',
      )
    "
  >
    <div class="section-container flex h-16 items-center justify-between md:h-[4.5rem]">
      <a href="#top" class="flex items-center" aria-label="98 Construction home" @click.prevent="onNav('#top')">
        <img
          src="/logo.png"
          alt="98 Construction"
          class="h-10 w-auto max-h-12 object-contain md:h-12 md:max-h-14"
          width="180"
          height="70"
        />
      </a>

      <nav class="hidden items-center gap-8 lg:flex" aria-label="Primary">
        <a
          v-for="item in company.nav"
          :key="item.href"
          :href="item.href"
          class="text-sm font-medium uppercase tracking-wider text-brand-gray transition hover:text-brand-orange"
          @click.prevent="onNav(item.href)"
        >
          {{ item.label }}
        </a>
        <Button href="#contact" size="sm" @click.prevent="onNav('#contact')">
          Get In Touch
        </Button>
      </nav>

      <button
        type="button"
        class="inline-flex size-11 items-center justify-center rounded-md text-brand-white lg:hidden"
        aria-label="Open menu"
        @click="mobileOpen = true"
      >
        <Menu class="size-6" />
      </button>
    </div>

    <Sheet v-model:open="mobileOpen" title="98 Construction" side="right">
      <nav class="flex flex-col gap-1" aria-label="Mobile">
        <a
          v-for="item in company.nav"
          :key="item.href"
          :href="item.href"
          class="flex min-h-11 items-center rounded-md px-3 text-base font-medium uppercase tracking-wider text-brand-white hover:bg-white/5 hover:text-brand-orange"
          @click.prevent="onNav(item.href)"
        >
          {{ item.label }}
        </a>
        <Button class="mt-4 w-full" href="#contact" @click.prevent="onNav('#contact')">
          Get In Touch
        </Button>
      </nav>
    </Sheet>
  </header>
</template>
