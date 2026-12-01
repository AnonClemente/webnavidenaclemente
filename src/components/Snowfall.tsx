/**
 * COMPONENTE Snowfall (Nieve cayendo)
 * ------------------------------------------------------------
 * Crea copos de nieve que caen suavemente por toda la pantalla.
 * Es puramente visual y usa animaciones CSS para que sea eficiente en móviles.
 *
 * Props:
 * - enabled: si la nieve está activa o no (se puede apagar desde los ajustes).
 */

import { useEffect } from 'react'

export function Snowfall({ enabled }: { enabled: boolean }) {
  useEffect(() => {
    if (!enabled) return

    const container = document.createElement('div')
    container.className = 'fixed inset-0 pointer-events-none z-[50] overflow-hidden'
    document.body.appendChild(container)

    // Número de copos según el tamaño de la pantalla (menos en móviles para ahorrar batería)
    const flakeCount = window.innerWidth < 768 ? 25 : 50

    for (let i = 0; i < flakeCount; i++) {
      const flake = document.createElement('div')
      flake.className = 'absolute rounded-full bg-white/60 snow-flake'
      const size = Math.random() * 6 + 2 // tamaño entre 2px y 8px
      flake.style.width = `${size}px`
      flake.style.height = `${size}px`
      flake.style.left = `${Math.random() * 100}%`
      flake.style.top = `${Math.random() * 100}%`
      flake.style.animationDelay = `${Math.random() * 10}s`
      flake.style.animationDuration = `${Math.random() * 10 + 10}s`
      flake.style.opacity = `${Math.random() * 0.7 + 0.3}`
      container.appendChild(flake)
    }

    return () => {
      document.body.removeChild(container)
    }
  }, [enabled])

  return null
}
