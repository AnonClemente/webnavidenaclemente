/**
 * SERVICIO DE FIRESTORE
 * ------------------------------------------------------------
 * Funciones para guardar y cargar los contenidos del calendario en
 * Google Cloud Firestore (colección `calendar_days`).
 *
 * Cada día es un documento con id = número del día ("1" ... "24").
 * Campos: id, title, message, isSpecial, unlockDate, contents[], updatedAt.
 *
 * Si Firebase no está configurado, las funciones devuelven null / no hacen nada,
 * y la aplicación sigue funcionando con los datos locales de src/data/calendar.ts.
 */

import {
  doc,
  setDoc,
  collection,
  getDocs,
  query,
  orderBy,
  writeBatch,
  serverTimestamp,
  onSnapshot,
} from 'firebase/firestore'
import { getDb } from '../firebase/config'
import type { DayContent } from '../types/calendar'

const DAYS_COLLECTION = 'calendar_days'

// Convierte un documento de Firestore en DayContent
function docToDay(docData: any): DayContent {
  return {
    id: docData.id ?? Number(docData.dayId ?? 0),
    title: docData.title ?? '',
    message: docData.message ?? '',
    isSpecial: docData.isSpecial ?? false,
    unlockDate: docData.unlockDate ?? '',
    contents: Array.isArray(docData.contents) ? docData.contents : [],
    updatedAt: docData.updatedAt ?? undefined,
  }
}

// Guarda los 24 días en Firestore (un solo batch = una operación)
export async function saveDaysToFirestore(days: DayContent[]): Promise<void> {
  const db = getDb()
  if (!db) throw new Error('Firestore no configurado. Revisa src/firebase/config.ts')
  const batch = writeBatch(db)
  days.forEach((day) => {
    const ref = doc(db, DAYS_COLLECTION, String(day.id))
    batch.set(ref, { ...day, updatedAt: serverTimestamp() })
  })
  await batch.commit()
}

// Carga los 24 días desde Firestore. Devuelve null si no hay datos o no está configurado.
export async function loadDaysFromFirestore(): Promise<DayContent[] | null> {
  const db = getDb()
  if (!db) return null
  const q = query(collection(db, DAYS_COLLECTION))
  const snap = await getDocs(q)
  if (snap.empty) return null
  const days = snap.docs.map((d) => docToDay(d.data())).sort((a, b) => a.id - b.id)
  return days
}

// Guarda un único día en Firestore
export async function saveDayToFirestore(day: DayContent): Promise<void> {
  const db = getDb()
  if (!db) throw new Error('Firestore no configurado.')
  const ref = doc(db, DAYS_COLLECTION, String(day.id))
  await setDoc(ref, { ...day, updatedAt: serverTimestamp() }, { merge: true })
}

// Escucha cambios en tiempo real en Firestore (útil en el panel de admin).
// Devuelve una función para dejar de escuchar.
export function onDaysSnapshot(callback: (days: DayContent[]) => void): () => void {
  const db = getDb()
  if (!db) return () => {}
  const q = query(collection(db, DAYS_COLLECTION), orderBy('id'))
  return onSnapshot(q, (snap) => {
    const days = snap.docs.map((d) => docToDay(d.data())).sort((a, b) => a.id - b.id)
    callback(days)
  })
}
