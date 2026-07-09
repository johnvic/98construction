<script setup lang="ts">
import { ref, watch } from 'vue'
import { useIntersectionObserver } from '@vueuse/core'
import { usePrefersReducedMotion } from '@/composables/usePrefersReducedMotion'

const props = defineProps<{
  value: number
  suffix?: string
  duration?: number
}>()

const { reduced } = usePrefersReducedMotion()
const el = ref<HTMLElement | null>(null)
const display = ref(0)
const started = ref(false)

function animate() {
  if (started.value) return
  started.value = true
  if (reduced.value) {
    display.value = props.value
    return
  }
  const duration = props.duration ?? 1400
  const start = performance.now()
  const from = 0
  const to = props.value

  function frame(now: number) {
    const t = Math.min(1, (now - start) / duration)
    const eased = 1 - Math.pow(1 - t, 3)
    display.value = Math.round(from + (to - from) * eased)
    if (t < 1) requestAnimationFrame(frame)
  }
  requestAnimationFrame(frame)
}

useIntersectionObserver(
  el,
  ([entry]) => {
    if (entry?.isIntersecting) animate()
  },
  { threshold: 0.4 },
)

watch(reduced, (v) => {
  if (v) display.value = props.value
})
</script>

<template>
  <span ref="el">
    {{ display }}{{ suffix ?? '' }}
  </span>
</template>
