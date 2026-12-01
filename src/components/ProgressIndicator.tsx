/**
 * COMPONENTE ProgressIndicator (Indicador de progreso)
 * ------------------------------------------------------------
 * Muestra cuántas sorpresas ha descubierto la usuaria de las 24 disponibles:
 * "Has descubierto X de 24 sorpresas".
 * Incluye una barra de progreso visual.
 */

import type { DayContent } from '../types/calendar'

interface ProgressIndicatorProps {
  days: DayContent[]
  openedDays: number[]
}

export function ProgressIndicator({ days, openedDays }: ProgressIndicatorProps) {
  const total = days.length
  const discovered = openedDays.length
  const percent = total === 0 ? 0 : Math.round((discovered / total) * 100)

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-serif text-wine-dark font-medium">
          Sorpresas descubiertas
        </span>
        <span className="text-sm font-bold text-gold">
          {discovered} de {total}
        </span>
      </div>
      <div className="w-full bg-pink/10 rounded-full h-3 overflow-hidden border border-pink/20">
        <div
          className="h-full bg-gradient-to-r from-gold to-wine rounded-full transition-all duration-700 ease-out"
          style={{ width: `${percent}%` }}
        />
      </div>
      <div className="mt-2 text-[11px] text-wine-dark/60 font-handwritten text-center">
        {percent === 100
          ? '¡Lo has descubierto todo! ❤️'
          : `Te quedan ${total - discovered} sorpresas por descubrir`}
      </div>
    </div>
  )
}
