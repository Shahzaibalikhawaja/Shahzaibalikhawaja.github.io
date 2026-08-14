// Shared scrollTo — glides via Locomotive Scroll when available, else falls back to native smooth scroll.
export function scrollToSection(target, offset = 0) {
  // Locomotive v5's scrollTo takes a Lenis target: number | HTMLElement | CSS selector string.
  const selector = target.startsWith('#') ? target : `#${target}`

  if (window.__locomotiveScroll) {
    window.__locomotiveScroll.scrollTo(selector, { offset, duration: 1.2 })
    return true
  }

  // Native fallback (Locomotive not ready, e.g. initial load)
  const el = document.querySelector(selector)
  el?.scrollIntoView({ behavior: 'smooth' })
  return false
}
