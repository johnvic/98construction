export function useSmoothScroll() {
  function scrollToHash(href: string) {
    if (!href.startsWith('#')) return
    const el = document.querySelector(href)
    if (!el) return
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    history.replaceState(null, '', href)
  }

  return { scrollToHash }
}
