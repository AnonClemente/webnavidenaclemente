/**
 * TIPOS DE DATOS DEL CALENDARIO
 * ------------------------------------------------------------
 * Define la "forma" de los datos que usa la aplicación.
 */

export type ContentType = 'text' | 'photo' | 'audio' | 'video'

export interface ContentItem {
  id: string
  type: ContentType
  title: string
  url?: string
  caption?: string
  order: number
}

export interface DayContent {
  id: number
  title: string
  message: string
  isSpecial: boolean
  contents: ContentItem[]
  unlockDate: string   // 'YYYY-MM-DD'
  updatedAt?: string   // marca de tiempo de la última modificación
}

export interface AppConfig {
  adminPasswordHash: string   // hash SHA-256 de la contraseña del admin (nunca texto plano)
  musicUrl?: string           // enlace a una canción navideña (opcional, p. ej. de Discord)
  musicOn: boolean            // si la música de fondo está activada
  snowEnabled: boolean
  soundEnabled: boolean
}

// Estado guardado en el navegador (progreso de días abiertos, ajustes de sonido/nieve)
export interface UserProgress {
  openedDays: number[]
  soundOn: boolean
  musicOn: boolean
  snowOn: boolean
}

export interface InternetDate {
  iso: string
  dateStr: string   // 'YYYY-MM-DD'
  source: 'internet' | 'device'
}

export interface LockedMessage {
  id: string
  text: string
}
