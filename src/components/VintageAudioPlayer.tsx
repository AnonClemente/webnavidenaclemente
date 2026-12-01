/**
 * COMPONENTE VintageAudioPlayer (Reproductor de audio vintage)
 * ------------------------------------------------------------
 * Reproductor estilo grabadora antigua para los audios románticos.
 * Permite reproducir, pausar y controlar el volumen. Incluye animación de ondas de sonido.
 */

import { useState, useRef, useEffect, useCallback } from 'react'
import { Play, Pause, Volume2, VolumeX } from 'lucide-react'

interface VintageAudioPlayerProps {
  url: string
  title?: string
  caption?: string
}

export function VintageAudioPlayer({ url, title, caption }: VintageAudioPlayerProps) {
  const [playing, setPlaying] = useState<boolean>(false)
  const [volume, setVolume] = useState<number>(0.7)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  useEffect(() => {
    if (!audioRef.current) {
      audioRef.current = new Audio(url)
      audioRef.current.volume = volume
    }
    if (audioRef.current) {
      audioRef.current.onended = () => setPlaying(false)
    }
    return () => {
      if (audioRef.current) {
        audioRef.current.pause()
        audioRef.current.src = ''
      }
    }
  }, [url, volume])

  const toggle = useCallback(() => {
    if (!audioRef.current) return
    if (playing) {
      audioRef.current.pause()
    } else {
      audioRef.current.play().catch(() => {
        // El navegador puede bloquear la reproducción automática
      })
    }
    setPlaying((prev) => !prev)
  }, [playing])

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const vol = parseFloat(e.target.value)
    setVolume(vol)
    if (audioRef.current) audioRef.current.volume = vol
  }

  return (
    <div className="bg-cream/60 backdrop-blur-md border border-cream/40 rounded-2xl p-5 shadow-lg relative overflow-hidden">
      {/* Detalle decorativo superior */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-wine via-pink to-green" />

      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <div>
            {title && (
              <h4 className="text-sm font-serif text-wine-dark font-medium">{title}</h4>
            )}
            {caption && (
              <p className="text-xs font-handwritten text-pink/70 italic mt-0.5">{caption}</p>
            )}
          </div>
          <div className="flex items-center gap-2 text-xs text-wine-dark/70">
            <Volume2 size={14} className={volume === 0 ? 'hidden' : undefined} />
            <VolumeX size={14} className={volume === 0 ? undefined : 'hidden'} />
            <input
              type="range"
              min="0"
              max="1"
              step="0.1"
              value={volume}
              onChange={handleVolumeChange}
              className="w-20 accent-wine"
            />
          </div>
        </div>

        {/* Botón de reproducción grande */}
        <button
          onClick={toggle}
          className="w-full py-3 rounded-xl flex items-center justify-center gap-3 bg-wine text-snow font-serif text-lg font-bold shadow-md hover:bg-wine-dark transition-all active:scale-95"
        >
          {playing ? <Pause size={24} /> : <Play size={24} />}
          <span>{playing ? 'Pausar audio' : 'Reproducir audio'}</span>
        </button>

        {/* Animación de ondas de sonido (solo visual cuando se reproduce) */}
        <div className="flex items-end gap-1 h-12 mt-2">
          {[1, 2, 3, 4, 5, 4, 3, 2, 1].map((h, i) => (
            <div
              key={i}
              className="w-2 bg-wine/30 rounded-t-sm transition-all duration-100 ease-linear"
              style={{
                height: playing ? `${h * (playing ? 6 : 2)}px` : `${h * 2}px`,
                opacity: playing ? 1 : 0.4,
              }}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
