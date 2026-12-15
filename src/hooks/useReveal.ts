import { useEffect } from 'react'

/**
 * Progressive scroll reveal for elements marked with `data-reveal`.
 * Content stays fully visible in SSR / without JavaScript; the hook only
 * hides elements once it is running, then eases them in when they enter view.
 */
export function useReveal() {
  useEffect(() => {
    const elements = Array.from(
      document.querySelectorAll<HTMLElement>('[data-reveal]'),
    )
    if (!elements.length) return

    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    if (reduceMotion) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          const element = entry.target as HTMLElement
          element.style.opacity = '1'
          element.style.transform = 'none'
          observer.unobserve(element)
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
    )

    for (const element of elements) {
      const delay = element.dataset.revealDelay
      element.style.transitionDelay = delay ? `${delay}ms` : ''
      element.style.opacity = '0'
      element.style.transform = 'translateY(18px)'
      observer.observe(element)
    }

    return () => observer.disconnect()
  }, [])
}
