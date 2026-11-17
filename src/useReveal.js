import { useEffect } from 'react'

// Revela elementos com [data-reveal] quando entram na tela (opacity + translate + blur curto).
// O estado inicial escondido só existe quando a classe `reveal-on` está no <html>
// (ligada no main.jsx apenas se o navegador suporta IntersectionObserver).
export function useReveal(dep) {
  useEffect(() => {
    const els = [...document.querySelectorAll('[data-reveal]:not([data-in])')]
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.setAttribute('data-in', ''))
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.setAttribute('data-in', '')
            io.unobserve(e.target)
          }
        })
      },
      { threshold: 0.08, rootMargin: '0px 0px -5% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [dep])
}
