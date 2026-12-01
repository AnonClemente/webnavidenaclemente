/**
 * HOOK useCalendar
 * ------------------------------------------------------------
 * Lógica principal del calendario:
 * - Obtiene la fecha desde Internet (para evitar saltarse días cambiando el reloj).
 * - Calcula qué días están desbloqueados según esa fecha.
 * - Lleva el progreso de días abiertos (guardado en localStorage).
 * - Permite abrir un día y calcular "X de 24 sorpresas descubiertas".
 */

import { useState, useEffect, useMemo, useCallback } from 'react'
import type { DayContent } from '../types/calendar'
import { isDayUnlocked, countUnlockedDays, daysUntilChristmas } from '../utils/dateHelpers'
import { getCurrentDate } from '../utils/internetDate'
import { useLocalStorage } from './useLocalStorage'

export function useCalendar(days: DayContent[]) {
  const { progress, save } = useLocalStorage()
  const [openedDays, setOpenedDays] = useState<number[]>(progress.openedDays)

  // Fecha actual: Internet si está disponible, dispositivo si no
  const [internetDate, setInternetDate] = useState<{
    dateStr: string
    source: string
  } | null>(null)
  const [dateLoading, setDateLoading] = useState(true)

  useEffect(() => {
    getCurrentDate().then((d) => {
      setInternetDate({ dateStr: d.dateStr, source: d.source })
      setDateLoading(false)
    })
  }, [])

  // Cargar progreso guardado al iniciar
  useEffect(() => {
    setOpenedDays(progress.openedDays)
  }, [progress.openedDays])

  // Días desbloqueados hoy según la fecha de Internet
  const unlockedIds = useMemo(
    () =>
      days
        .filter((d) => isDayUnlocked(d.unlockDate, internetDate?.dateStr ?? undefined))
        .map((d) => d.id),
    [days, internetDate?.dateStr]
  )

  const unlockedCount = countUnlockedDays(days, internetDate?.dateStr ?? undefined)
  const openedCount = openedDays.length
  const day24 = days.find((d) => d.id === 24)

  const canOpen = useCallback(
    (dayId: number) => unlockedIds.includes(dayId),
    [unlockedIds]
  )

  const isOpened = useCallback(
    (dayId: number) => openedDays.includes(dayId),
    [openedDays]
  )

  const openDay = useCallback(
    (dayId: number) => {
      if (isOpened(dayId)) return
      const next = [...openedDays, dayId].sort((a, b) => a - b)
      setOpenedDays(next)
      save({ ...progress, openedDays: next })
    },
    [openedDays, save, progress, isOpened]
  )

  const daysLeft = daysUntilChristmas(internetDate?.dateStr ?? todayStartStrFallback())

  return {
    days,
    unlockedIds,
    unlockedCount,
    openedDays,
    openedCount,
    day24,
    daysLeft,
    internetDate,
    dateLoading,
    canOpen,
    isOpened,
    openDay,
    progress,
    save,
  }
}

// Fecha del dispositivo como respaldo para el contador (formato YYYY-MM-DD)
function todayStartStrFallback(): string {
  const now = new Date()
  return new Date(now.getFullYear(), now.getMonth(), now.getDate()).toISOString().slice(0, 10)
}
