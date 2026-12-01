/**
 * MENSAJES ALEATORIOS PARA DÍAS BLOQUEADOS
 * ------------------------------------------------------------
 * Cuando la usuaria intenta abrir un día que aún no está disponible,
 * se muestra uno de estos mensajes al azar para que tenga gracia.
 */

export const defaultLockedMessages = [
  'No tengas prisa, mi niña. Las mejores cosas se hacen esperar. ❤️',
  'Todavía no toca, pero te quiero muchísimo.',
  'Una sorpresa cada día, ¿recuerdas? 🎁',
  'Tendrás que esperar un poquito más, preciosa.',
  'La magia de la Navidad también está en saber esperar.',
  'No es momento todavía, pero ya falta menos. ❤️',
  'Cuidado, que me vas a descubrir antes de tiempo. 😉',
]

// Elige un mensaje al azar de la lista
export function pickRandomLockedMessage(messages: string[]): string {
  if (messages.length === 0) {
    return 'Todavía no toca, amor. ❤️'
  }
  const index = Math.floor(Math.random() * messages.length)
  return messages[index]
}
