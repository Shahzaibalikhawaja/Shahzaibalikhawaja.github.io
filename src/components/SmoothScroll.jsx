import { useEffect } from 'react'
import LocomotiveScroll from 'locomotive-scroll'

function SmoothScroll({ children }) {
  useEffect(() => {
    // v5 defaults to full-page window scrolling — no container element required.
    const scroll = new LocomotiveScroll({
      lenisOptions: {
        smoothWheel: true,
        lerp: 0.08, // momentum feel — lower = more glide
      },
      autoStart: true,
    })

    window.__locomotiveScroll = scroll

    // Recompute dimensions when images/fonts settle
    const t = setTimeout(() => scroll.resize(), 500)

    return () => {
      clearTimeout(t)
      scroll.destroy()
      if (window.__locomotiveScroll === scroll) window.__locomotiveScroll = null
    }
  }, [])

  return children
}

export default SmoothScroll
