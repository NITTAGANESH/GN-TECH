import { useEffect } from 'react'

const CARDS = '.service-card, .gallery-item, .product-card, .reviewer-card, .stat, .about-photo'
const REVEAL = `${CARDS}, .section-title, .contact-card, .about-text, .about-card, .reviews-badge`

// Scroll reveal + 3D tilt. Works for cards that load later from the API too.
export default function useMotion() {
  useEffect(() => {
    const root = document.querySelector('.site')
    if (!root || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('in')
          io.unobserve(e.target)
        }
      }),
      { threshold: 0.08 },
    )
    const seen = new WeakSet()
    const watch = () =>
      root.querySelectorAll(REVEAL).forEach((el) => {
        if (!seen.has(el)) {
          seen.add(el)
          el.classList.add('reveal')
          io.observe(el)
        }
      })
    watch()
    const mo = new MutationObserver(watch)
    mo.observe(root, { childList: true, subtree: true })

    let tilted = null
    const reset = () => {
      if (tilted) tilted.style.transform = ''
      tilted = null
    }
    const move = (e) => {
      if (e.pointerType !== 'mouse') return
      root.style.setProperty('--mx', (e.clientX / window.innerWidth - 0.5).toFixed(3))
      root.style.setProperty('--my', (e.clientY / window.innerHeight - 0.5).toFixed(3))
      const card = e.target.closest(CARDS)
      if (card !== tilted) reset()
      if (!card) return
      tilted = card
      const r = card.getBoundingClientRect()
      const x = (e.clientX - r.left) / r.width - 0.5
      const y = (e.clientY - r.top) / r.height - 0.5
      card.style.transform = `perspective(700px) rotateX(${-y * 12}deg) rotateY(${x * 14}deg) translateZ(10px)`
    }
    root.addEventListener('pointermove', move)
    root.addEventListener('pointerleave', reset)

    return () => {
      io.disconnect()
      mo.disconnect()
      root.removeEventListener('pointermove', move)
      root.removeEventListener('pointerleave', reset)
    }
  }, [])
}
