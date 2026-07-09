import { computed } from 'vue'
import { usePreferredReducedMotion } from '@vueuse/core'

export function usePrefersReducedMotion() {
  const preferred = usePreferredReducedMotion()
  const reduced = computed(() => preferred.value === 'reduce')
  return { reduced }
}
