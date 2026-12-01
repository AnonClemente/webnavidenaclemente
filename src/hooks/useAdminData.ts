/**
 * HOOK useAdminData
 * ------------------------------------------------------------
 * Gestiona la lectura y guardado de los contenidos de los 24 días.
 *
 * Estrategia de almacenamiento:
 *  1. Los datos "de fábrica" viven en src/data/calendar.ts (calendarData).
 *  2. Las ediciones del panel de administración se guardan en localStorage
 *     (clave 'adviento-days-edited') para que persistan al recargar.
 *  3. Si Firebase/Firestore está configurado, los cambios también se envían a
 *     Firestore (colección calendar_days), así los datos están en la nube y
 *     no se pierden aunque borres el localStorage.
 *
 * Así la aplicación funciona SIN configurar nada (datos locales), pero puedes
 * conectarla a Firestore siguiendo el README.md para que esté en Google Cloud.
 */

import { useState, useCallback, useMemo, useEffect } from 'react'
import type { DayContent, ContentItem, ContentType } from '../types/calendar'
import { calendarData } from '../data/calendar'
import {
  saveDaysToFirestore,
  loadDaysFromFirestore,
  saveDayToFirestore,
} from '../services/firestore'
import { isFirebaseReady } from '../firebase/config'
const STORAGE_KEY = 'adviento-days-edited'

// Genera un id único sencillo para cada elemento de contenido
export function generateContentId(): string {
  return `c-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
}

// Crea un elemento de contenido vacío según su tipo
export function createEmptyContent(type: ContentType): ContentItem {
  return {
    id: generateContentId(),
    type,
    title: '',
    url: '',
    caption: '',
    order: Date.now(),
  }
}

// Lee las ediciones guardadas en localStorage
function loadEditedDays(): Map<number, DayContent> {
  if (typeof window === 'undefined') return new Map()
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return new Map()
    const parsed = JSON.parse(raw) as Record<number, DayContent>
    return new Map(Object.entries(parsed).map(([id, day]) => [Number(id), day]))
  } catch {
    return new Map()
  }
}

// Guarda todas las ediciones en localStorage
function saveEditedDays(edited: Map<number, DayContent>): void {
  if (typeof window === 'undefined') return
  try {
    const obj: Record<number, DayContent> = {}
    edited.forEach((day, id) => {
      obj[id] = day
    })
    localStorage.setItem(STORAGE_KEY, JSON.stringify(obj))
  } catch {
    // ignorar si el navegador no permite escribir
  }
}

export function useAdminData() {
  const [editedDays, setEditedDays] = useState<Map<number, DayContent>>(() =>
    loadEditedDays()
  )
  const [firestoreStatus, setFirestoreStatus] = useState<'idle' | 'syncing' | 'synced' | 'error'>('idle')

  // Los 24 días aplicando las ediciones guardadas sobre los originales
  const allDays = useMemo(() => {
    return calendarData.map((day) => {
      const edited = editedDays.get(day.id)
      return edited ?? day
    })
  }, [editedDays])

  // Intenta cargar desde Firestore al iniciar (si está configurado)
  useEffect(() => {
    let mounted = true
    loadDaysFromFirestore()
      .then((daysFromFirestore) => {
        if (!mounted) return
        if (daysFromFirestore && daysFromFirestore.length > 0) {
          // Si hay datos en Firestore y no hay ediciones locales, usarlos
          if (editedDays.size === 0) {
            const m = new Map<number, DayContent>()
            daysFromFirestore.forEach((d) => m.set(d.id, d))
            setEditedDays(m)
          }
          setFirestoreStatus('synced')
        } else {
          setFirestoreStatus('idle')
        }
      })
      .catch(() => {
        if (mounted) setFirestoreStatus('idle')
      })
    return () => {
      mounted = false
    }
  }, [editedDays.size])

  const getDay = useCallback(
    (id: number): DayContent | undefined => {
      const edited = editedDays.get(id)
      if (edited) return edited
      return calendarData.find((d) => d.id === id)
    },
    [editedDays]
  )

  const saveDay = useCallback(
    (day: DayContent) => {
      setEditedDays((prev) => {
        const next = new Map(prev)
        next.set(day.id, day)
        saveEditedDays(next)
        // También subir a Firestore si está disponible (no bloquea la UI)
        saveDayToFirestore(day).catch(() => {
          // Firestore no configurado o error: los datos siguen en localStorage
        })
        return next
      })
    },
    []
  )

  const addContentToDay = useCallback(
    (dayId: number, item: ContentItem) => {
      const day = getDay(dayId)
      if (!day) return
      const next = {
        ...day,
        contents: [...day.contents, item].sort((a, b) => a.order - b.order),
      }
      saveDay(next)
    },
    [getDay, saveDay]
  )

  const updateContentInDay = useCallback(
    (dayId: number, contentId: string, updates: Partial<ContentItem>) => {
      const day = getDay(dayId)
      if (!day) return
      const next = {
        ...day,
        contents: day.contents.map((c) =>
          c.id === contentId ? { ...c, ...updates } : c
        ),
      }
      saveDay(next)
    },
    [getDay, saveDay]
  )

  const removeContentFromDay = useCallback(
    (dayId: number, contentId: string) => {
      const day = getDay(dayId)
      if (!day) return
      const next = {
        ...day,
        contents: day.contents.filter((c) => c.id !== contentId),
      }
      saveDay(next)
    },
    [getDay, saveDay]
  )

  const reorderContentsInDay = useCallback(
    (dayId: number, orderedIds: string[]) => {
      const day = getDay(dayId)
      if (!day) return
      const orderMap = new Map(orderedIds.map((id, i) => [id, i]))
      const next = {
        ...day,
        contents: [...day.contents].sort(
          (a, b) => (orderMap.get(a.id) ?? 999) - (orderMap.get(b.id) ?? 999)
        ),
      }
      saveDay(next)
    },
    [getDay, saveDay]
  )

  const resetDay = useCallback(
    (dayId: number) => {
      setEditedDays((prev) => {
        const next = new Map(prev)
        next.delete(dayId)
        saveEditedDays(next)
        return next
      })
    },
    []
  )

  const resetAll = useCallback(() => {
    setEditedDays(new Map())
    saveEditedDays(new Map())
  }, [])

  // Subir todo lo editado a Firestore (botón del panel de administración)
  const uploadToFirestore = useCallback(async () => {
    setFirestoreStatus('syncing')
    try {
      await saveDaysToFirestore(allDays)
      setFirestoreStatus('synced')
    } catch {
      setFirestoreStatus('error')
    }
  }, [allDays])

  return {
    allDays,
    getDay,
    saveDay,
    addContentToDay,
    updateContentInDay,
    removeContentFromDay,
    reorderContentsInDay,
    resetDay,
    resetAll,
    uploadToFirestore,
    firestoreStatus,
    hasEdits: editedDays.size > 0,
    isFirebaseReady: isFirebaseReady(),
  }
}
