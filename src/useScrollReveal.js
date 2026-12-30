import { useEffect } from 'react'

// Reveals the old sections as they scroll into view. Runs again on every page change.
export default function useScrollReveal(pathname) {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('is-revealed')
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    )
    document
      .querySelectorAll('.reveal-on-scroll, .reveal-left, .reveal-right, .reveal-scale')
      .forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [pathname])
}
