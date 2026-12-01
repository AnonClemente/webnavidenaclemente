/**
 * COMPONENTE Calendar (Calendario principal de 24 días)
 * ------------------------------------------------------------
 * Renderiza las 24 tarjetas en una cuadrícula visualmente atractiva.
 * Incluye el indicador de progreso ("X de 24 sorpresas descubiertas")
 * y el contenido del día actualmente abierto.
 *
 * Recibe unlockedIds (días que se pueden abrir según la fecha de Internet)
 * y openedDays (días que la usuaria ya abrió).
 */

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Heart, ArrowLeft, X } from 'lucide-react'
import { DayCard } from './DayCard'
import { DayContent } from './DayContent'
import { ProgressIndicator } from './ProgressIndicator'
import type { DayContent as DayContentType } from '../types/calendar'

interface CalendarProps {
  days: DayContentType[]
  unlockedIds: number[]
  openedDays: number[]
  openDay: (dayId: number) => void
  lockedMessages: string[]
  soundOn: boolean
  playEffect?: (type: string) => void
  internetDate?: { dateStr: string; source: string } | null
  dateLoading?: boolean
}

export function Calendar({
  days,
  unlockedIds,
  openedDays,
  openDay,
  lockedMessages,
  soundOn,
  playEffect,
  internetDate,
  dateLoading,
}: CalendarProps) {
  const [openDayId, setOpenDayId] = useState<number | null>(null)
  const [letterIsOpen, setLetterIsOpen] = useState<boolean>(false)

  const currentDay = openDayId ? days.find((d) => d.id === openDayId) : undefined

  // Cerrar el día abierto al pulsar el botón de volver
  const closeDay = () => {
    setOpenDayId(null)
    setLetterIsOpen(false)
  }

  // Texto de la fuente de la fecha (útil para verificar que usa Internet)
  const dateBadge =
    internetDate?.source === 'internet'
      ? 'Fecha sincronizada con Internet 🌐'
      : dateLoading
      ? 'Sincronizando fecha...'
      : 'Fecha del dispositivo 💻'

  return (
    <div className="space-y-6">
      {/* Indicador de progreso */}
      <ProgressIndicator days={days} openedDays={openedDays} />

      <div className="flex items-center justify-between mb-2">
        <div className="flex flex-col">
          <h2 className="text-2xl font-serif text-wine-dark font-bold">
            Calendario de Adviento
          </h2>
          <span className="text-xs font-handwritten text-pink/70 italic">
            24 días, 24 sorpresas ❤️
          </span>
        </div>
        <span className="text-[10px] text-wine-dark/50 font-handwritten uppercase tracking-wider">
          {dateBadge}
        </span>
      </div>

      {/* Cuadrícula de días */}
      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3 md:gap-4">
        {days.map((day) => {
          const isUnlocked = unlockedIds.includes(day.id)
          const isOpened = openedDays.includes(day.id)
          return (
            <DayCard
              key={day.id}
              day={day}
              isUnlocked={isUnlocked}
              isOpened={isOpened}
              onOpen={openDay}
              lockedMessages={lockedMessages}
              soundOn={soundOn}
              playEffect={playEffect}
            />
          )
        })}
      </div>

      {/* Vista del día abierto (se superpone al calendario) */}
      <AnimatePresence>
        {currentDay && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed inset-0 z-[60] bg-cream/95 backdrop-blur-md p-6 md:p-12 overflow-y-auto"
          >
            <div className="max-w-2xl mx-auto">
              <button
                onClick={closeDay}
                className="flex items-center gap-1 text-wine-dark/70 hover:text-wine font-medium mb-6"
              >
                <ArrowLeft size={18} /> Volver al calendario
              </button>

              <div className="flex items-center gap-3 mb-2">
                <Heart size={20} className="text-pink" />
                <span className="text-lg font-serif text-wine-dark font-bold">
                  Día {currentDay.id}: {currentDay.title}
                </span>
                {currentDay.isSpecial && (
                  <span className="bg-gold text-snow text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">
                    día especial
                  </span>
                )}
              </div>

              <DayContent
                day={currentDay}
                isOpen={true}
                onToggleLetter={() => setLetterIsOpen((p) => !p)}
                letterIsOpen={letterIsOpen}
              />

              <button
                onClick={closeDay}
                className="mt-8 w-full py-3 rounded-xl bg-wine text-snow font-serif text-lg font-bold flex items-center justify-center gap-2 hover:bg-wine-dark transition-all shadow-lg"
              >
                <X size={20} /> Cerrar sorpresa
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
