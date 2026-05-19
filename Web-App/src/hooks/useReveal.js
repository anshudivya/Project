import { useEffect } from 'react'

export function useReveal(dep) {
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add('in')
        })
      },
      { threshold: 0.1 }
    )
    const els = document.querySelectorAll('.rv')
    els.forEach((el) => obs.observe(el))
    return () => obs.disconnect()
  }, [dep])
}
