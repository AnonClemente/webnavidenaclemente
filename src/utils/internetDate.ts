/**
 * FECHA DESDE INTERNET
 * ------------------------------------------------------------
 * Obtiene la fecha actual desde una API pública de Internet para evitar que
 * alguien pueda saltarse los días bloqueados cambiando el reloj del dispositivo.
 *
 * Se intenta consultar varias APIs públicas (con timeout). Si todas fallan
 * (sin red, bloqueadas, etc.), se usa la fecha del dispositivo como respaldo.
 * El resultado se guarda en caché durante 5 minutos para no consultar
 * Internet en cada render.
 */

import type { InternetDate } from '../types/calendar'

const TIME_ENDPOINTS = [
  'https://worldtimeapi.org/api/timezone/Etc/UTC',
  'https://worldtimeapi.org/api/ip',
]

// Fecha del dispositivo como respaldo
function deviceDate(): InternetDate {
  const now = new Date()
  return {
    iso: now.toISOString(),
    dateStr: now.toISOString().slice(0, 10),
    source: 'device',
  }
}

// Fetch con timeout usando AbortController
function fetchWithTimeout(url: string, ms: number): Promise<any> {
  const controller = new AbortController()
  const id = setTimeout(() => controller.abort(), ms)
  return fetch(url, { signal: controller.signal })
    .then((r) => r.json())
    .finally(() => clearTimeout(id))
}

// Intenta leer la fecha desde Internet
async function fetchInternetDate(timeoutMs = 7000): Promise<InternetDate> {
  for (const url of TIME_ENDPOINTS) {
    try {
      const data: any = await fetchWithTimeout(url, timeoutMs)
      let iso: string | undefined
      if (data.datetime) iso = data.datetime
      else if (data.utc_datetime) iso = data.utc_datetime
      else if (data.utc) iso = data.utc

      if (iso) {
        const d = new Date(iso)
        if (!isNaN(d.getTime())) {
          return {
            iso: d.toISOString(),
            dateStr: d.toISOString().slice(0, 10),
            source: 'internet',
          }
        }
      }
    } catch {
      // sigue con el siguiente endpoint
    }
  }
  return deviceDate()
}

// Caché en memoria para no consultar Internet cada render
let cachedDate: { value: InternetDate; ts: number } | null = null
const CACHE_MS = 5 * 60 * 1000 // 5 minutos

// Devuelve la fecha actual (Internet si está disponible, dispositivo si no)
export async function getCurrentDate(): Promise<InternetDate> {
  const now = Date.now()
  if (cachedDate && now - cachedDate.ts < CACHE_MS) return cachedDate.value
  const value = await fetchInternetDate()
  cachedDate = { value, ts: now }
  return value
}
