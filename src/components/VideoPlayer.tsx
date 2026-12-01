/**
 * COMPONENTE VideoPlayer (Reproductor de vídeo personalizado)
 * ------------------------------------------------------------
 * Muestra un vídeo dentro de una tarjeta decorativa, con controles nativos
 * del navegador pero con estilo acorde a la web. Adaptado a móviles.
 */

import { useState } from 'react'

interface VideoPlayerProps {
  url: string
  title?: string
  caption?: string
}

export function VideoPlayer({ url, title, caption }: VideoPlayerProps) {
  const [error, setError] = useState<boolean>(false)

  return (
    <div className="bg-cream/60 backdrop-blur-md border border-cream/40 rounded-2xl p-5 shadow-lg relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-green via-wine to-pink" />

      <div className="flex flex-col gap-3">
        {title && (
          <h4 className="text-sm font-serif text-wine-dark font-medium">{title}</h4>
        )}
        {caption && (
          <p className="text-xs font-handwritten text-pink/70 italic">{caption}</p>
        )}

        {/* Contenedor del vídeo con relación de aspecto 16:9 */}
        <div className="relative aspect-video overflow-hidden rounded-xl border border-wine/20 bg-black shadow-inner">
          <video
            controls
            className="w-full h-full object-cover"
            poster=""
            onError={() => setError(true)}
          >
            <source src={url} type="video/mp4" />
            Tu navegador no soporta la reproducción de vídeos.
          </video>
          {error && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-pink/10 border border-dashed border-pink/30 text-pink text-xs font-handwritten p-4 text-center">
              <p>Vídeo no disponible</p>
              <p className="text-[10px] mt-1">Sube tu vídeo a Discord y copia el enlace</p>
            </div>
          )}
        </div>

        <p className="text-[11px] text-wine-dark/50 text-center font-handwritten uppercase tracking-wider mt-1">
          Vídeo para ti, amor ❤️
        </p>
      </div>
    </div>
  )
}
