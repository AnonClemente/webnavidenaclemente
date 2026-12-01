/**
 * COMPONENTE MusicToggle (Botón de música)
 * ------------------------------------------------------------
 * Activa o desactiva la música navideña de fondo.
 * Si hay un enlace de música configurado (en src/data/calendar.ts), se reproduce.
 */

import { useState, useEffect, useRef } from 'react'
import { useApp } from '../context/AppContext'

export function MusicToggle() {
  const { config, setConfig } = useApp()
  const [playing, setPlaying] = useState<boolean>(config.musicOn ?? false)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  useEffect(() => {
    // Crear el elemento de audio solo si hay un enlace de música
    if (!config.musicUrl) {
      setPlaying(false)
      return
    }

    if (!audioRef.current) {
      audioRef.current = new Audio(config.musicUrl)
      audioRef.current.loop = true
      audioRef.current.volume = 0.6
    }

    if (playing) {
      audioRef.current.play().catch(() => {
        // El navegador bloquea la reproducción automática hasta que el usuario interactúe
      })
    } else {
      audioRef.current.pause()
    }

    return () => {
      if (audioRef.current) {
        audioRef.current.pause()
        audioRef.current.src = ''
      }
    }
  }, [playing, config.musicUrl])

  const handleToggle = async () => {
    const next = !playing
    setPlaying(next)
    await setConfig({ musicOn: next })
  }

  return (
    <button
      onClick={handleToggle}
      className="relative flex items-center gap-2 px-4 py-2 rounded-full bg-wine/80 backdrop-blur-md border border-wine/30 text-snow text-sm font-medium hover:bg-wine transition-all active:scale-95"
    >
      <span className={playing ? 'text-gold' : 'text-pink/80'}>{playing ? '🎵' : '♪'}</span>
      <span>{playing ? 'Música encendida' : 'Música apagada'}</span>
      {!config.musicUrl && (
        <span className="text-xs text-pink/60 ml-2">(sin música configurada)</span>
      )}
    </button>
  )
}
