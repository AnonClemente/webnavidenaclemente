/**
 * COMPONENTE DayContent (Contenido de un día)
 * ------------------------------------------------------------
 * Recibe la lista de elementos de un día y renderiza cada uno según su tipo:
 * texto (carta), foto (Polaroid), audio (reproductor vintage) o vídeo.
 * También incluye la carta principal del día.
 */

import { LoveLetter } from './LoveLetter'
import { PolaroidPhoto } from './PolaroidPhoto'
import { VintageAudioPlayer } from './VintageAudioPlayer'
import { VideoPlayer } from './VideoPlayer'
import type { DayContent } from '../types/calendar'

interface DayContentProps {
  day: DayContent
  isOpen: boolean
  onToggleLetter: () => void
  letterIsOpen: boolean
}

export function DayContent({
  day,
  isOpen,
  onToggleLetter,
  letterIsOpen,
}: DayContentProps) {
  if (!isOpen) return null

  // Ordenamos los contenidos por su campo `order`
  const sortedContents = [...day.contents].sort((a, b) => a.order - b.order)

  return (
    <div className="space-y-6">
      {/* Carta principal del día */}
      <div className="mx-auto">
        <LoveLetter
          message={day.message}
          isOpen={letterIsOpen}
          onToggle={onToggleLetter}
        />
      </div>

      {/* Contenidos multimedia (fotos, audios, vídeos y textos extras) */}
      {sortedContents.map((item) => {
        if (item.type === 'text') {
          return (
            <div key={item.id} className="mx-auto max-w-md">
              <LoveLetter
                message={`¡${item.title}! Este día tiene un mensaje especial solo para ti.`}
                isOpen={letterIsOpen}
                onToggle={onToggleLetter}
              />
            </div>
          )
        }
        if (item.type === 'photo' && item.url) {
          return (
            <div key={item.id} className="mx-auto">
              <PolaroidPhoto
                url={item.url}
                caption={item.caption}
                title={item.title}
              />
            </div>
          )
        }
        if (item.type === 'audio' && item.url) {
          return (
            <div key={item.id} className="mx-auto">
              <VintageAudioPlayer
                url={item.url}
                title={item.title}
                caption={item.caption}
              />
            </div>
          )
        }
        if (item.type === 'video' && item.url) {
          return (
            <div key={item.id} className="mx-auto">
              <VideoPlayer
                url={item.url}
                title={item.title}
                caption={item.caption}
              />
            </div>
          )
        }
        return null
      })}
    </div>
  )
}
