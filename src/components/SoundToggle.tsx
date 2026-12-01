/**
 * COMPONENTE SoundToggle (Botón de efectos de sonido)
 * ------------------------------------------------------------
 * Activa o desactiva los pequeños efectos de sonido al abrir regalos, pulsar botones, etc.
 */

import { useState } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage'

export function SoundToggle() {
  const { save, progress } = useLocalStorage()
  const [soundOn, setSoundOn] = useState<boolean>(progress.soundOn)

  const handleToggle = () => {
    const next = !soundOn
    setSoundOn(next)
    save({ ...progress, soundOn: next })
  }

  // Reproduce un pequeño efecto de sonido si el sonido está activado
  const playEffect = (type: 'open' | 'click' | 'success') => {
    if (!soundOn) return
    try {
      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)()
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.connect(gain)
      gain.connect(ctx.destination)
      if (type === 'open') {
        osc.type = 'sine'
        osc.frequency.setValueAtTime(600, ctx.currentTime)
        osc.frequency.exponentialRampToValueAtTime(1200, ctx.currentTime + 0.1)
        gain.gain.setValueAtTime(0.1, ctx.currentTime)
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.2)
        osc.start()
        osc.stop(ctx.currentTime + 0.2)
      } else if (type === 'click') {
        osc.type = 'square'
        osc.frequency.setValueAtTime(400, ctx.currentTime)
        gain.gain.setValueAtTime(0.05, ctx.currentTime)
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.1)
        osc.start()
        osc.stop(ctx.currentTime + 0.1)
      } else {
        osc.type = 'triangle'
        osc.frequency.setValueAtTime(800, ctx.currentTime)
        osc.frequency.exponentialRampToValueAtTime(1600, ctx.currentTime + 0.15)
        gain.gain.setValueAtTime(0.1, ctx.currentTime)
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.25)
        osc.start()
        osc.stop(ctx.currentTime + 0.25)
      }
    } catch {
      // ignorar errores de audio
    }
  }

  return {
    soundOn,
    setSoundOn,
    handleToggle,
    playEffect,
  } as unknown
}

// Componente visual del toggle (se usa el hook arriba para la lógica)
export function SoundToggleUI() {
  const { save, progress } = useLocalStorage()
  const [soundOn, setSoundOn] = useState<boolean>(progress.soundOn)

  const handleToggle = () => {
    const next = !soundOn
    setSoundOn(next)
    save({ ...progress, soundOn: next })
  }

  return (
    <button
      onClick={handleToggle}
      className="relative flex items-center gap-2 px-4 py-2 rounded-full bg-wine/80 backdrop-blur-md border border-wine/30 text-snow text-sm font-medium hover:bg-wine transition-all active:scale-95"
    >
      <span>{soundOn ? '🔊' : '🔇'}</span>
      <span>{soundOn ? 'Sonido encendido' : 'Sonido apagado'}</span>
    </button>
  )
}
