/**
 * COMPONENTE PolaroidPhoto (Foto estilo instantánea)
 * ------------------------------------------------------------
 * Muestra una foto con borde blanco y sombra realista, como una fotografía
 * impresa de cámara instantánea. Incluye una frase manuscrita debajo.
 * Se puede ampliar pulsando sobre ella.
 */

import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'

interface PolaroidPhotoProps {
  url: string
  caption?: string
  title?: string
}

export function PolaroidPhoto({ url, caption, title }: PolaroidPhotoProps) {
  const [expanded, setExpanded] = useState<boolean>(false)
  const imgRef = useRef<HTMLImageElement>(null)
  const [error, setError] = useState<boolean>(false)

  return (
    <motion.div
      whileHover={{ rotate: 3, scale: 1.02 }}
      whileTap={{ scale: 0.95 }}
      onClick={() => setExpanded(true)}
      className="relative cursor-pointer group"
    >
      {/* Polaroid */}
      <div className="relative bg-snow p-4 pb-12 rounded-sm shadow-xl border border-snow/80 rotate-[-2deg] group-hover:rotate-0 transition-transform duration-300">
        <div className="relative overflow-hidden rounded-sm aspect-[1/1]">
          <img
            ref={imgRef}
            src={url}
            alt={title || 'Foto'}
            className="w-full h-full object-cover"
            onError={() => setError(true)}
          />
          {error && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-pink/10 border border-dashed border-pink/30 text-pink text-xs font-handwritten p-4">
              <p>Foto no disponible</p>
              <p className="text-[10px] mt-1">Sube tu foto a Discord y copia el enlace</p>
            </div>
          )}
        </div>
        {caption && (
          <p className="mt-2 text-center text-xs font-handwritten text-wine-dark italic select-none">
            '{caption}'
          </p>
        )}
      </div>

      {/* Vista ampliada de la foto */}
      <AnimatePresence>
        {expanded && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setExpanded(false)}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center"
            />
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="fixed inset-0 z-51 flex items-center justify-center p-4"
            >
              <div className="bg-snow p-6 pb-16 rounded-xl shadow-2xl border border-snow max-w-[90vw] max-h-[90vh] flex flex-col items-center relative">
                <button
                  onClick={() => setExpanded(false)}
                  className="absolute top-4 right-4 w-10 h-10 rounded-full bg-wine text-snow flex items-center justify-center hover:bg-wine-dark transition-colors"
                >
                  <X size={20} />
                </button>
                {!error && (
                  <img
                    src={url}
                    alt={title || 'Foto'}
                    className="max-w-full max-h-[60vh] object-contain rounded-lg"
                  />
                )}
                {error && <p className="text-pink text-center mt-4">Esta foto no se pudo cargar.</p>}
                {caption && (
                  <p className="mt-4 text-center text-sm font-handwritten text-wine-dark italic">
                    '{caption}'
                  </p>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
