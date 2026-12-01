/**
 * HOOK useLocalStorage
 * ------------------------------------------------------------
 * Guarda y lee información en el almacenamiento del navegador (localStorage).
 * Así el progreso (qué días ha abierto la usuaria) no se pierde al recargar la página.
 *
 * Nota: como no usamos base de datos, el progreso se guarda solo en este navegador.
 * Si ella abre la web desde otro móvil o navegador, empezará desde cero.
 */

import { useState, useCallback } from 'react'
import type { UserProgress } from '../types/calendar'

// Clave que usamos para guardar el progreso en localStorage
const STORAGE_KEY = 'adviento-progreso'

// Valores por defecto del progreso
export const defaultProgress: UserProgress = {
  openedDays: [],
  soundOn: true,
  musicOn: false,
  snowOn: true,
}

// Lee el progreso guardado (o los valores por defecto si no hay nada guardado)
export function loadProgress(): UserProgress {
  if (typeof window === 'undefined') return defaultProgress
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return defaultProgress
    const parsed = JSON.parse(raw) as Partial<UserProgress>
    return {
      ...defaultProgress,
      openedDays: Array.isArray(parsed.openedDays) ? parsed.openedDays : [],
      soundOn: parsed.soundOn ?? defaultProgress.soundOn,
      musicOn: parsed.musicOn ?? defaultProgress.musicOn,
      snowOn: parsed.snowOn ?? defaultProgress.snowOn,
    }
  } catch {
    return defaultProgress
  }
}

// Guarda el progreso completo en localStorage
export function saveProgress(progress: UserProgress): void {
  if (typeof window === 'undefined') return
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
  } catch {
    // Si el navegador no permite escribir (modo privado), lo ignoramos
  }
}

// Hook de React que expone el progreso y una función para guardarlo
export function useLocalStorage() {
  const [progress, setProgress] = useState<UserProgress>(defaultProgress)

  // Cargar progreso al iniciar el componente
  const load = useCallback(() => {
    setProgress(loadProgress())
  }, [])

  // Guardar progreso nuevo
  const save = useCallback((next: UserProgress) => {
    saveProgress(next)
    setProgress(next)
  }, [])

  return { progress, setProgress, load, save }
}
