// Shared scrollTo — glides via Locomotive Scroll when available, else falls back to native.
export function scrollToSection(target, offset = 0) {
  if (window.__locomotiveScroll) {
    window.__locomotiveScroll.scrollTo(target, { offset, duration: 1.2 })
    return true
  }
  return false
}
