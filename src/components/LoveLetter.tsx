/**
 * COMPONENTE LoveLetter (Carta de amor)
 * ------------------------------------------------------------
 * Muestra el mensaje romántico del día como si fuera una carta escrita a mano,
 * sobre papel color crema, con un sobre decorativo que se abre al pulsar.
 * Incluye animación de escritura progresiva (tipo máquina de escribir).
 */

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Heart, Mail, Sparkles } from 'lucide-react'

interface LoveLetterProps {
  message: string
  isOpen: boolean
  onToggle: () => void
}

// Hook sencillo para animación de escritura progresiva (carácter por carácter)
function useTypewriterEffect(chars: string[], isOpen: boolean): string {
  const [displayed, setDisplayed] = useState<string>('')

  useEffect(() => {
    if (!isOpen) {
      setDisplayed('')
      return
    }
    let i = 0
    const interval = setInterval(() => {
      setDisplayed(chars.slice(0, i).join(''))
      i++
      if (i > chars.length) clearInterval(interval)
    }, 25) // velocidad de escritura (ms por carácter)
    return () => clearInterval(interval)
  }, [chars, isOpen])

  return displayed
}

export function LoveLetter({ message, isOpen, onToggle }: LoveLetterProps) {
  // Dividimos el mensaje en caracteres para la animación de escritura progresiva
  const chars = message.split('')
  const displayed = useTypewriterEffect(chars, isOpen)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      className="relative w-full max-w-md mx-auto"
    >
      {/* Sobre decorativo que se cierra/abre */}
      <div
        className="absolute inset-0 bg-wine rounded-2xl shadow-[0_20px_40px_-10px_rgba(114,47,55,0.4)]"
        style={{
          clipPath: isOpen
            ? 'polygon(0 0, 100% 0, 100% 70%, 50% 90%, 0 70%)'
            : 'polygon(0 0, 100% 0, 100% 100%, 0 100%)',
        }}
      />
      {/* Solapa del sobre */}
      <div
        className="absolute top-0 left-0 right-0 h-1/2 bg-wine-dark rounded-t-2xl transform-origin-top transition-all duration-500"
        style={{ rotate: isOpen ? '-180deg' : '0deg' }}
      />

      {/* Botón para abrir/cerrar la carta */}
      <button
        onClick={onToggle}
        className="absolute bottom-4 right-4 w-10 h-10 rounded-full bg-cream text-wine-dark flex items-center justify-center shadow-lg hover:scale-110 transition-all z-10"
        aria-label={isOpen ? 'Cerrar carta' : 'Abrir carta'}
      >
        {isOpen ? <Mail size={20} /> : <Heart size={20} />}
      </button>

      {/* Carta visible solo cuando está abierta */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="relative bg-cream border-2 border-wine/20 rounded-2xl p-6 md:p-10 shadow-[0_10px_30px_-5px_rgba(0,0,0,0.3)] min-h-[300px] flex flex-col"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2 text-wine-dark font-serif text-sm italic">
                <Sparkles size={16} className="text-gold" />
                <span className="text-wine font-serif">Para ti, con amor</span>
              </div>
              <Heart size={14} className="text-pink/60 animate-pulse" />
            </div>

            <div className="flex-grow text-wine-dark font-serif text-lg md:text-xl leading-relaxed italic relative">
              <div className="absolute top-0 left-0 right-0 h-px bg-wine/30" />
              <p className="relative z-10 whitespace-pre-wrap">{displayed}</p>
              <div className="absolute bottom-0 left-0 right-0 h-px bg-wine/30" />
            </div>

            <div className="mt-4 text-right text-xs text-pink/60 font-handwritten">
              Hoy, siempre y para siempre. ❤️
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
