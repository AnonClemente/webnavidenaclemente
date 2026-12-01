/**
 * COMPONENTE WelcomeScreen (Pantalla de bienvenida)
 * ------------------------------------------------------------
 * Es lo primero que ve la usuaria al entrar. Muestra un mensaje romántico,
 * un contador de días hasta Navidad y un botón para entrar al calendario.
 * Al pulsar el botón se activa una transición animada y se muestra el calendario.
 */

import { motion } from 'framer-motion'
import { ArrowRight, Heart, Snowflake } from 'lucide-react'
import { Countdown } from './Countdown'
import { MusicToggle } from './MusicToggle'
import { SoundToggleUI } from './SoundToggle'

interface WelcomeScreenProps {
  onEnter: () => void
  snowOn: boolean
  toggleSnow: () => void
}

export function WelcomeScreen({
  onEnter,
  snowOn,
  toggleSnow,
}: WelcomeScreenProps) {
  return (
    <div className="flex flex-col items-center justify-center h-full w-full p-6 text-snow relative overflow-hidden">
      {/* Mensaje romántico principal */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center px-4 max-w-2xl mb-10"
      >
        <div className="inline-flex items-center gap-2 mb-6 animate-pulse">
          <Heart size={24} className="text-pink" />
          <span className="text-pink/90 font-serif text-sm italic uppercase tracking-widest">
            para ti, mi amor
          </span>
        </div>
        <h1 className="text-[clamp(1.5rem,7vw,3rem)] font-serif font-bold text-wine-dark mb-6 leading-tight drop-shadow-md">
          24 días, 24 pequeñas sorpresas<br />
          y una sola persona con la que quiero compartirlas.
        </h1>
        <p className="text-[clamp(1rem,3vw,1.25rem)] font-handwritten text-wine-dark/90 leading-relaxed">
          Cada día de diciembre abre una tarjeta y descubre un mensaje, una foto,
          un audio o un vídeo hecho solo para ti. ❤️
        </p>
      </motion.div>

      {/* Contador hasta Navidad */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.8 }}
        className="mb-10"
      >
        <Countdown />
      </motion.div>

      {/* Botón de entrada */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.8 }}
        className="mb-8"
      >
        <button
          onClick={onEnter}
          className="group relative px-8 py-4 rounded-full bg-gradient-to-r from-wine to-wine-dark text-snow font-serif text-lg font-bold shadow-[0_0_30px_rgba(114,47,55,0.5)] hover:from-pink hover:to-wine transition-all transform hover:-translate-y-1 active:scale-95 overflow-hidden"
        >
          <span className="relative z-10 flex items-center gap-2">
            Descubrir nuestra Navidad <ArrowRight size={20} />
          </span>
          <div className="absolute inset-0 bg-gold/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </button>
      </motion.div>

      {/* Controles de sonido, música y nieve */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7, duration: 0.8 }}
        className="flex flex-wrap items-center justify-center gap-4"
      >
        <SoundToggleUI />
        <MusicToggle />
        <button
          onClick={toggleSnow}
          className={`flex items-center gap-2 px-4 py-2 rounded-full bg-wine/80 backdrop-blur-md border border-wine/30 text-snow text-sm font-medium hover:bg-wine transition-all ${
            snowOn ? 'shadow-[0_0_15px_rgba(201,162,39,0.4)]' : ''
          }`}
        >
          <Snowflake size={16} />
          <span>{snowOn ? 'Nieve encendida' : 'Nieve apagada'}</span>
        </button>
      </motion.div>

      <p className="mt-10 text-[11px] text-wine-dark/50 font-handwritten uppercase tracking-widest">
        Usa auriculares para una mejor experiencia ❤️
      </p>
    </div>
  )
}
