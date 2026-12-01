/**
 * DATOS DE LOS 24 DÍAS (datos de fábrica)
 * ------------------------------------------------------------
 * Aquí viven los contenidos originales de cada día. Sirven de respaldo
 * y se usan si no se ha configurado Firestore.
 *
 * Para personalizar, edita este archivo O usa el panel de administración
 * de la web (los cambios del panel se guardan en Firestore y en localStorage).
 *
 * Las fotos, audios y vídeos deben apuntar a enlaces directos.
 * Puedes subirlos a Discord y pegar el enlace del archivo en el campo `url`.
 *
 * Las fechas de desbloqueo son del año en curso (2026): del 1 al 24 de diciembre.
 * Se desbloquean automáticamente según la fecha real (desde Internet).
 *
 * El día 24 está marcado como isSpecial: true (sorpresa final).
 */

import type { DayContent } from '../types/calendar'

export const calendarData: DayContent[] = [
  {
    id: 1,
    title: 'Nuestro primer día juntos',
    message:
      'Hola mi amor. Empieza nuestra cuenta atrás hacia la Navidad. Quiero que sepas que cada día que pase a tu lado es el mejor regalo que puedo recibir. ❤️',
    isSpecial: false,
    unlockDate: '2026-12-01',
    contents: [
      { id: 'd1-c1', type: 'text', title: 'Carta de bienvenida', order: 1 },
      {
        id: 'd1-c2',
        type: 'photo',
        title: 'Nosotros',
        url: 'https://cdn.discordapp.com/attachments/placeholder/dia1-foto.jpg',
        caption: 'Nuestra primera Navidad juntos ❤️',
        order: 2,
      },
      {
        id: 'd1-c3',
        type: 'audio',
        title: 'Mensaje de audio',
        url: 'https://cdn.discordapp.com/attachments/placeholder/dia1-audio.mp3',
        caption: 'Grabado pensando en ti',
        order: 3,
      },
    ],
  },
  {
    id: 2,
    title: 'El sonido de tu risa',
    message: 'No hay nada en este mundo que me guste más que escucharte reír. Eres mi canción favorita. 🎄',
    isSpecial: false,
    unlockDate: '2026-12-02',
    contents: [{ id: 'd2-c1', type: 'text', title: 'Un pensamiento para ti', order: 1 }],
  },
  {
    id: 3,
    title: 'Bajo el muérdago',
    message: 'Cerquita, como siempre soñé. Cada instante contigo se siente como un baile bajo el muérdago. ❤️',
    isSpecial: false,
    unlockDate: '2026-12-03',
    contents: [
      {
        id: 'd3-c1',
        type: 'video',
        title: 'Un vídeo especial',
        url: 'https://cdn.discordapp.com/attachments/placeholder/dia3-video.mp4',
        caption: 'Para ti, mi amor',
        order: 1,
      },
    ],
  },
  {
    id: 4,
    title: 'Nuestra galería de recuerdos',
    message: 'Tantas fotos, tantas sonrisas. Cada una guarda un pedacito de nuestra historia. 📸',
    isSpecial: false,
    unlockDate: '2026-12-04',
    contents: [
      {
        id: 'd4-c1',
        type: 'photo',
        title: 'Recuerdo 1',
        url: 'https://cdn.discordapp.com/attachments/placeholder/dia4-foto1.jpg',
        caption: 'Siempre tú',
        order: 1,
      },
      {
        id: 'd4-c2',
        type: 'photo',
        title: 'Recuerdo 2',
        url: 'https://cdn.discordapp.com/attachments/placeholder/dia4-foto2.jpg',
        caption: 'Mi lugar favorito',
        order: 2,
      },
      {
        id: 'd4-c3',
        type: 'photo',
        title: 'Recuerdo 3',
        url: 'https://cdn.discordapp.com/attachments/placeholder/dia4-foto3.jpg',
        caption: 'Contigo es mejor',
        order: 3,
      },
    ],
  },
  {
    id: 5,
    title: 'Cinco minutos de calma',
    message: 'Respira. Cierra los ojos. Piensa en mí. Estoy aquí, siempre, deseando lo mejor para ti. ❤️',
    isSpecial: false,
    unlockDate: '2026-12-05',
    contents: [{ id: 'd5-c1', type: 'text', title: 'Carta corta', order: 1 }],
  },
  {
    id: 6,
    title: 'Tu voz',
    message: 'Oír tu voz es como volver a casa. No importa dónde esté, contigo estoy en mi sitio. 🎄',
    isSpecial: false,
    unlockDate: '2026-12-06',
    contents: [
      {
        id: 'd6-c1',
        type: 'audio',
        title: 'Susurro navideño',
        url: 'https://cdn.discordapp.com/attachments/placeholder/dia6-audio.mp3',
        caption: 'Para ti',
        order: 1,
      },
    ],
  },
  {
    id: 7,
    title: 'Siete deseos',
    message: 'Si pudiera pedir siete deseos esta Navidad, los siete serían tenerte a mi lado. ❤️',
    isSpecial: false,
    unlockDate: '2026-12-07',
    contents: [{ id: 'd7-c1', type: 'text', title: 'Mis siete deseos', order: 1 }],
  },
  {
    id: 8,
    title: 'Ocho luces',
    message: 'Tú eres la luz que ilumina mis días más oscuros. Gracias por brillar conmigo. ✨',
    isSpecial: false,
    unlockDate: '2026-12-08',
    contents: [
      {
        id: 'd8-c1',
        type: 'photo',
        title: 'Tu sonrisa',
        url: 'https://cdn.discordapp.com/attachments/placeholder/dia8-foto.jpg',
        caption: 'Mi luz',
        order: 1,
      },
    ],
  },
  {
    id: 9,
    title: 'Nueve susurros',
    message: 'Cerca de tu oído, solo tengo cosas bonitas que decirte. Te quiero, y punto. 🎄',
    isSpecial: false,
    unlockDate: '2026-12-09',
    contents: [{ id: 'd9-c1', type: 'text', title: 'Carta susurrada', order: 1 }],
  },
  {
    id: 10,
    title: 'Diez abrazos',
    message: 'Te daría diez abrazos cada día si pudiera. Son mi lugar seguro en este mundo. ❤️',
    isSpecial: false,
    unlockDate: '2026-12-10',
    contents: [{ id: 'd10-c1', type: 'text', title: 'Mi abrazo para ti', order: 1 }],
  },
  {
    id: 11,
    title: 'Once estrellas',
    message: 'Mira el cielo. Cada estrella es un recuerdo nuestro. Y la más brillante eres tú. ✨',
    isSpecial: false,
    unlockDate: '2026-12-11',
    contents: [
      {
        id: 'd11-c1',
        type: 'photo',
        title: 'Noche estrellada',
        url: 'https://cdn.discordapp.com/attachments/placeholder/dia11-foto.jpg',
        caption: 'Tú y yo bajo las estrellas',
        order: 1,
      },
    ],
  },
  {
    id: 12,
    title: 'Doce campanadas',
    message: 'Cuando lleguen las doce, quiero estar contigo. Brindemos por nosotros. 🥂',
    isSpecial: false,
    unlockDate: '2026-12-12',
    contents: [
      {
        id: 'd12-c1',
        type: 'audio',
        title: 'Campanadas de amor',
        url: 'https://cdn.discordapp.com/attachments/placeholder/dia12-audio.mp3',
        caption: 'Para brindar por ti',
        order: 1,
      },
    ],
  },
  {
    id: 13,
    title: 'Trece deseos',
    message: 'Trece deseos, y ninguno se compara con tenerte cerca esta Navidad. ❤️',
    isSpecial: false,
    unlockDate: '2026-12-13',
    contents: [{ id: 'd13-c1', type: 'text', title: 'Mi deseo número uno', order: 1 }],
  },
  {
    id: 14,
    title: 'Catorce latidos',
    message: 'Mi corazón late por ti. Cada latido dice tu nombre. Te quiero más que ayer. 🎄',
    isSpecial: false,
    unlockDate: '2026-12-14',
    contents: [{ id: 'd14-c1', type: 'text', title: 'Latido número uno', order: 1 }],
  },
  {
    id: 15,
    title: 'Quince fotos',
    message: 'Quince instantes congelados en el tiempo, y todos tienen algo en común: tú. 📸',
    isSpecial: false,
    unlockDate: '2026-12-15',
    contents: [
      {
        id: 'd15-c1',
        type: 'photo',
        title: 'Mi instante favorito',
        url: 'https://cdn.discordapp.com/attachments/placeholder/dia15-foto.jpg',
        caption: 'Para siempre',
        order: 1,
      },
    ],
  },
  {
    id: 16,
    title: 'Dieciséis poemas',
    message: 'Si escribiera un poema por cada día que pasamos juntos, no habría tinta suficiente. ❤️',
    isSpecial: false,
    unlockDate: '2026-12-16',
    contents: [{ id: 'd16-c1', type: 'text', title: 'Poema para ella', order: 1 }],
  },
  {
    id: 17,
    title: 'Diecisiete estrellas',
    message: 'Diecisiete estrellas brillan esta noche, pero ninguna brilla tanto como tus ojos. ✨',
    isSpecial: false,
    unlockDate: '2026-12-17',
    contents: [
      {
        id: 'd17-c1',
        type: 'audio',
        title: 'Canción de cuna',
        url: 'https://cdn.discordapp.com/attachments/placeholder/dia17-audio.mp3',
        caption: 'Dulces sueños',
        order: 1,
      },
    ],
  },
  {
    id: 18,
    title: 'Dieciocho abrazos',
    message: 'Dieciocho razones para quererte, y solo he empezado a contar. Te amo. 🎄',
    isSpecial: false,
    unlockDate: '2026-12-18',
    contents: [{ id: 'd18-c1', type: 'text', title: 'Razón número uno', order: 1 }],
  },
  {
    id: 19,
    title: 'Diecinueve deseos',
    message: 'Mi deseo de Navidad ya se cumplió: tenerte a mi lado. ❤️',
    isSpecial: false,
    unlockDate: '2026-12-19',
    contents: [{ id: 'd19-c1', type: 'text', title: 'Mi deseo', order: 1 }],
  },
  {
    id: 20,
    title: 'Veinte noches',
    message: 'Veinte noches pensando en ti, y cada una es más dulce que la anterior. Buenas noches, amor. 🌙',
    isSpecial: false,
    unlockDate: '2026-12-20',
    contents: [
      {
        id: 'd20-c1',
        type: 'audio',
        title: 'Noche de paz',
        url: 'https://cdn.discordapp.com/attachments/placeholder/dia20-audio.mp3',
        caption: 'Descansa, mi amor',
        order: 1,
      },
    ],
  },
  {
    id: 21,
    title: 'Veintiuno corazones',
    message: 'Veintiuno latidos por minuto solo de pensar en ti. Eres mi casa. ❤️',
    isSpecial: false,
    unlockDate: '2026-12-21',
    contents: [
      {
        id: 'd21-c1',
        type: 'photo',
        title: 'Mi corazón para ti',
        url: 'https://cdn.discordapp.com/attachments/placeholder/dia21-foto.jpg',
        caption: 'Siempre tuyo',
        order: 1,
      },
    ],
  },
  {
    id: 22,
    title: 'Veintidós estrellas',
    message: 'Veintidós deseos bajo las estrellas, y todos son para ti. ✨',
    isSpecial: false,
    unlockDate: '2026-12-22',
    contents: [{ id: 'd22-c1', type: 'text', title: 'Veintidós deseos', order: 1 }],
  },
  {
    id: 23,
    title: 'Veintitrés abrazos',
    message: 'Mañana es Navidad. Estoy contando las horas para estar contigo. Te quiero muchísimo. 🎄',
    isSpecial: false,
    unlockDate: '2026-12-23',
    contents: [{ id: 'd23-c1', type: 'text', title: 'Carta de víspera', order: 1 }],
  },
  {
    id: 24,
    title: '¡Feliz Navidad, amor mío!',
    message:
      'Ha llegado el día más especial. 24 días, 24 sorpresas y una sola persona con la que quería compartirlas: tú. ❤️ Esta es mi carta final, mi regalo más grande: todo mi amor, hoy y siempre. Feliz Navidad, mi vida.',
    isSpecial: true,
    unlockDate: '2026-12-24',
    contents: [
      { id: 'd24-c1', type: 'text', title: 'Carta de Navidad', order: 1 },
      {
        id: 'd24-c2',
        type: 'photo',
        title: 'Nuestro mejor recuerdo',
        url: 'https://cdn.discordapp.com/attachments/placeholder/dia24-foto.jpg',
        caption: 'Feliz Navidad, amor mío ❤️',
        order: 2,
      },
    ],
  },
]

// Mensajes que se muestran al intentar abrir un día bloqueado.
export const lockedMessages = [
  'No tengas prisa, mi niña. Las mejores cosas se hacen esperar. ❤️',
  'Todavía no toca, pero te quiero muchísimo.',
  'Una sorpresa cada día, ¿recuerdas? 🎁',
  'Tendrás que esperar un poquito más, preciosa.',
  'La magia de la Navidad también está en saber esperar.',
  'No es momento todavía, pero ya falta menos. ❤️',
  'Cuidado, que me vas a descubrir antes de tiempo. 😉',
]

// Configuración general de la app
// IMPORTANTE: adminPasswordHash es el hash SHA-256 de la contraseña.
// Por defecto la contraseña es "navidad2026".
// Si cambias la contraseña desde el panel de administración, se guarda el nuevo hash en Firestore.
export const appConfig = {
  adminPasswordHash:
    'eb75d1288917be867ef113a5fc8f9cdee42feec65e211eb43ce34d281c9e1e44',
  musicUrl: undefined,
  musicOn: false,
  snowEnabled: true,
  soundEnabled: true,
}
