/**
 * COMPONENTE Stars (Estrellas brillantes de fondo)
 * ------------------------------------------------------------
 * Pequeños puntos de luz que titilan suavemente detrás del calendario,
 * dando sensación de cielo nocturno estrellado.
 */

import { useEffect } from 'react'

export function Stars({ enabled }: { enabled: boolean }) {
  useEffect(() => {
    if (!enabled) return

    const container = document.createElement('div')
    container.className = 'fixed inset-0 pointer-events-none z-[10] overflow-hidden'
    document.body.appendChild(container)

    const starCount = window.innerWidth < 768 ? 30 : 60
    for (let i = 0; i < starCount; i++) {
      const star = document.createElement('div')
      star.className = 'absolute bg-white rounded-full twinkle-star'
      const size = Math.random() * 3 + 1
      star.style.width = `${size}px`
      star.style.height = `${size}px`
      star.style.left = `${Math.random() * 100}%`
      star.style.top = `${Math.random() * 100}%`
      star.style.opacity = `${Math.random() * 0.8 + 0.2}`
      star.style.animationDelay = `${Math.random() * 5}s`
      container.appendChild(star)
    }

    const style = document.createElement('style')
    style.textContent = `
      @keyframes twinkle {
        0%, 100% { opacity: 0.2; transform: scale(1); }
        50% { opacity: 0.9; transform: scale(1.3); }
      }
      .twinkle-star { animation: twinkle 3s ease-in-out infinite; }
    `
    document.head.appendChild(style)

    return () => {
      document.body.removeChild(container)
      document.head.removeChild(style)
    }
  }, [enabled])

  return null
}
