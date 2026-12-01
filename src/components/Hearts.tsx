/**
 * COMPONENTE Hearts (Corazones flotantes)
 * ------------------------------------------------------------
 * Corazones que suben flotando por la pantalla, como si subieran al cielo.
 * Se usa en momentos especiales (al abrir un día, en el día 24).
 */

import { useEffect } from 'react'

export function Hearts({ active }: { active: boolean }) {
  useEffect(() => {
    if (!active) return

    const container = document.createElement('div')
    container.className = 'fixed inset-0 pointer-events-none z-[50] overflow-hidden'
    document.body.appendChild(container)

    const heartCount = window.innerWidth < 768 ? 8 : 15
    const colors = ['#ff4d6d', '#ff8fab', '#c9a227', '#e8a0bc']

    for (let i = 0; i < heartCount; i++) {
      const heart = document.createElement('div')
      heart.className = 'absolute text-xl select-none'
      heart.innerHTML = '❤️'
      heart.style.left = `${Math.random() * 100}%`
      heart.style.top = `${100 + Math.random() * 20}%`
      heart.style.fontSize = `${Math.random() * 1.5 + 1}rem`
      heart.style.color = colors[Math.floor(Math.random() * colors.length)]
      heart.style.animation = `floatUp ${Math.random() * 4 + 4}s ease-out infinite`
      heart.style.animationDelay = `${Math.random() * 5}s`
      container.appendChild(heart)
    }

    const style = document.createElement('style')
    style.textContent = `
      @keyframes floatUp {
        0% { transform: translateY(0) rotate(0deg); opacity: 1; }
        100% { transform: translateY(-100vh) rotate(30deg); opacity: 0; }
      }
    `
    document.head.appendChild(style)

    return () => {
      document.body.removeChild(container)
      document.head.removeChild(style)
    }
  }, [active])

  return null
}
