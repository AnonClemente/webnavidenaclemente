/**
 * COMPONENTE DayCard (Tarjeta de un día del calendario)
 * ------------------------------------------------------------
 * Cada día es una tarjeta que puede estar:
 * - bloqueada (aún no llegó su fecha): muestra un candado y no se puede abrir.
 * - disponible (llegó su fecha pero no se abrió): brilla e invita a abrirla.
 * - abierta (ya se abrió): muestra una marca (check) y su título.
 *
 * Al pulsar una disponible se abre su contenido. Al pulsar una bloqueada se
 * muestra un mensaje de espera romántico.
 */

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Lock, Check, Gift, Sun } from 'lucide-react'
import { LockedModal } from './LockedModal'
import type { DayContent as DayContentType } from '../types/calendar'

interface DayCardProps {
  day: DayContentType
  isUnlocked: boolean
  isOpened: boolean
  onOpen: (dayId: number) => void
  lockedMessages: string[]
  soundOn: boolean
  playEffect?: (type: string) => void
}

export function DayCard({
  day,
  isUnlocked,
  isOpened,
  onOpen,
  lockedMessages,
  soundOn,
  playEffect,
}: DayCardProps) {
  const [lockedModalOpen, setLockedModalOpen] = useState<boolean>(false)

  const handleClick = () => {
    if (!isUnlocked) {
      // Día futuro: mostrar mensaje de bloqueo
      setLockedModalOpen(true)
      if (soundOn && playEffect) playEffect('click')
      return
    }
    onOpen(day.id)
    if (soundOn && playEffect) playEffect('open')
  }

  const isAvailable = isUnlocked && !isOpened

  return (
    <>
      <motion.div
        whileHover={{ y: isAvailable ? -8 : 0, scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={handleClick}
        className={`
          relative group cursor-pointer rounded-2xl p-3 md:p-4 aspect-[1/1.15]
          transition-all duration-300
          ${cardClasses(isOpened, isAvailable)}
        `}
      >
        {/* Brillo animado en días disponibles */}
        {/* Número del día */}
        <div className="relative z-10 flex items-center justify-center">
          <div
            className={`w-10 h-10 rounded-full flex items-center justify-center font-serif font-bold text-xl shadow-md ${
              isOpened
                ? 'bg-gold text-snow'
                : 'bg-cream text-wine-dark border border-wine/30'
            }`}
          >
            {day.id}
          </div>
        </div>

        {/* Icono según estado */}
        <div className="absolute top-3 right-3 z-10">
          {isOpened ? (
            <Check size={20} className="text-gold drop-shadow-md" />
          ) : !isUnlocked ? (
            <Lock size={20} className="text-snow/60" />
          ) : (
            <Gift size={20} className="text-pink animate-bounce" />
          )}
        </div>

        {/* Decoración estacional */}
        <div className="absolute bottom-2 left-2 z-10 text-xs opacity-70 group-hover:opacity-100 transition-opacity">
          <Sun size={12} className="text-gold" />
        </div>

        {/* Título corto cuando está abierto */}
        {isOpened && (
          <div className="absolute bottom-3 left-3 right-3 z-10 bg-wine/90 backdrop-blur rounded-lg px-2 py-1 text-[11px] text-snow text-center font-medium shadow-lg">
            {day.title}
          </div>
        )}

        {/* Efecto de partículas al abrir */}
        <AnimatePresence>
          {isOpened && (
            <motion.span
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-3xl"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
            >
              ✨
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Ventana de día bloqueado */}
      <LockedModal
        isOpen={lockedModalOpen}
        onClose={() => setLockedModalOpen(false)}
        messages={lockedMessages}
      />
    </>
  )
}

function cardClasses(
  isOpened: boolean,
  isAvailable: boolean
): string {
  if (isOpened) {
    return 'bg-green/10 border border-green/30 shadow-[0_0_20px_rgba(27,67,50,0.2)]'
  }
  if (isAvailable) {
    return 'bg-cream border border-wine/40 shadow-[0_0_25px_rgba(201,162,39,0.35)]'
  }
  return 'bg-snow/10 border border-snow/20 backdrop-blur-sm'
}
