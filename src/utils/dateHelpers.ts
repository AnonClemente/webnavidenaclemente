/**
 * UTILIDADES DE FECHA
 * ------------------------------------------------------------
 * Funciones para saber qué días del calendario están desbloqueados.
 *
 * IMPORTANTE: la fecha de referencia viene de Internet (ver src/utils/internetDate.ts)
 * para que no se pueda saltar días cambiando el reloj del dispositivo.
 * Si la red falla, se usa la fecha del dispositivo como respaldo.
 */

// Convierte una fecha 'YYYY-MM-DD' en un objeto Date al inicio del día
export function parseDate(dateString: string): Date {
  const [year, month, day] = dateString.split('-').map(Number)
  return new Date(year, month - 1, day)
}

// Devuelve la fecha de hoy sin hora (inicio del día) en formato 'YYYY-MM-DD'
// usando el dispositivo (solo como respaldo si falla Internet)
export function todayStartStr(): string {
  const now = new Date()
  return new Date(now.getFullYear(), now.getMonth(), now.getDate()).toISOString().slice(0, 10)
}

// Indica si un día ya se puede abrir (su fecha de desbloqueo ya llegó o pasó)
// todayStr es 'YYYY-MM-DD'. Si no se pasa, usa la fecha del dispositivo.
export function isDayUnlocked(unlockDate: string, todayStr?: string): boolean {
  const today = todayStr ? parseDate(todayStr) : parseDate(todayStartStr())
  const unlock = parseDate(unlockDate)
  return today >= unlock
}

// Cuenta cuántos días del calendario están desbloqueados hoy
export function countUnlockedDays(
  days: { unlockDate: string }[],
  todayStr?: string
): number {
  return days.filter((day) => isDayUnlocked(day.unlockDate, todayStr)).length
}

// Devuelve cuántos días faltan para Navidad (25 de diciembre del año actual)
export function daysUntilChristmas(todayStr: string): number {
  const today = parseDate(todayStr)
  const year = today.getFullYear()
  const christmas = new Date(year, 11, 25) // mes 11 = diciembre (0-indexado)
  const diffMs = christmas.getTime() - today.getTime()
  return Math.ceil(diffMs / (1000 * 60 * 60 * 24))
}

// Formatea una fecha para mostrarla bonito
export function formatDate(dateString: string): string {
  const date = parseDate(dateString)
  return date.toLocaleDateString('es-ES', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  })
}
