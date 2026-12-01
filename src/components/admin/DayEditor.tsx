/**
 * COMPONENTE DayEditor (Editor de un día)
 * ------------------------------------------------------------
 * Editor completo para modificar un día del calendario desde el panel
 * de administración. Permite editar:
 * - Título y mensaje (carta de amor)
 * - Día especial (día 24)
 * - Fecha de desbloqueo
 * - Contenidos multimedia (fotos, audios, vídeos, textos extra)
 * - Orden de los contenidos
 *
 * Los cambios se guardan en localStorage (useAdminData).
 */

import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Trash2,
  Upload,
  Eye,
  Save,
  X,
  TextQuote,
  Image,
  Music,
  Video,
} from 'lucide-react'
import { useAdminData, createEmptyContent } from '../../hooks/useAdminData'
import type { ContentType, DayContent } from '../../types/calendar'
import { PolaroidPhoto } from '../PolaroidPhoto'
import { VintageAudioPlayer } from '../VintageAudioPlayer'
import { VideoPlayer } from '../VideoPlayer'
import { LoveLetter } from '../LoveLetter'
import type { ContentItem } from '../../types/calendar'

interface DayEditorProps {
  dayId: number
  onClose: () => void
  onSaved: () => void
}

const TYPE_LABELS: Record<ContentType, string> = {
  text: 'Texto / carta',
  photo: 'Fotografía',
  audio: 'Audio',
  video: 'Vídeo',
}

const TYPE_ICONS: Record<ContentType, React.ReactNode> = {
  text: <TextQuote size={16} />,
  photo: <Image size={16} />,
  audio: <Music size={16} />,
  video: <Video size={16} />,
}

export function DayEditor({ dayId, onClose, onSaved }: DayEditorProps) {
  const {
    getDay,
    saveDay,
    addContentToDay,
    updateContentInDay,
    removeContentFromDay,
    reorderContentsInDay,
    resetDay,
    hasEdits,
  } = useAdminData()

  const day = getDay(dayId)

  if (!day) {
    return (
      <div className="flex items-center justify-center p-4 text-pink">
        Día no encontrado
      </div>
    )
  }

  // Estado local del formulario (se inicializa con los datos del día)
  const [form, setForm] = useState<DayContent>({ ...day })
  const [previewOpen, setPreviewOpen] = useState<boolean>(false)
  const [saving, setSaving] = useState<boolean>(false)

  const handleSave = async () => {
    setSaving(true)
    saveDay(form)
    setSaving(false)
    onSaved()
  }

  const handleReset = () => {
    resetDay(dayId)
    setForm({ ...getDay(dayId)! })
  }

  // --- Contenidos ---

  const addContent = (type: ContentType) => {
    const item = createEmptyContent(type)
    addContentToDay(dayId, item)
    setForm({ ...getDay(dayId)! })
  }

  const updateContent = (contentId: string, updates: Partial<ContentItem>) => {
    updateContentInDay(dayId, contentId, updates)
    setForm({ ...getDay(dayId)! })
  }

  const removeContent = (contentId: string) => {
    removeContentFromDay(dayId, contentId)
    setForm({ ...getDay(dayId)! })
  }

  const moveContent = (contentId: string, direction: 'up' | 'down') => {
    const contents = [...form.contents]
    const index = contents.findIndex((c) => c.id === contentId)
    if (index === -1) return
    const target = direction === 'up' ? index - 1 : index + 1
    if (target < 0 || target >= contents.length) return
    ;[contents[index], contents[target]] = [contents[target], contents[index]]
    contents.forEach((c, i) => (c.order = i))
    reorderContentsInDay(dayId, contents.map((c) => c.id))
    setForm({ ...form, contents })
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-cream/95 backdrop-blur-md rounded-3xl p-6 md:p-10 shadow-2xl border border-wine/20 max-w-3xl w-full max-h-[95vh] overflow-y-auto"
      >
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-serif text-wine-dark font-bold mb-1">
              Editando Día {form.id}
            </h2>
            <p className="text-xs text-wine-dark/50 font-handwritten">
              Los cambios se guardan en el navegador
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-wine text-snow flex items-center justify-center hover:bg-wine-dark transition-all"
          >
            <X size={20} />
          </button>
        </div>

        <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
          {/* Básicos del día */}
          <div className="grid gap-4">
            <div className="col-span-full">
              <label className="block text-sm font-medium text-wine-dark mb-1.5">
                Título del día
              </label>
              <input
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-snow border border-wine/30 focus:ring-2 focus:ring-wine outline-none"
                placeholder="Ej: Nuestro primer día"
              />
            </div>

            <div className="col-span-full">
              <label className="block text-sm font-medium text-wine-dark mb-1.5">
                Mensaje / carta de amor
              </label>
              <textarea
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                rows={6}
                className="w-full px-4 py-3 rounded-xl bg-snow border border-wine/30 focus:ring-2 focus:ring-wine outline-none font-serif italic"
                placeholder="Escribe tu mensaje romántico aquí..."
              />
            </div>

            <div className="flex items-center gap-3">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.isSpecial}
                  onChange={(e) =>
                    setForm({ ...form, isSpecial: e.target.checked })
                  }
                  className="rounded bg-snow border-wine text-wine focus:ring-wine"
                />
                <span className="text-sm font-medium text-wine-dark">
                  Marcar como día especial (sorpresa final)
                </span>
              </label>
            </div>

            <div>
              <label className="block text-sm font-medium text-wine-dark mb-1.5">
                Fecha de desbloqueo
              </label>
              <input
                type="date"
                value={form.unlockDate}
                onChange={(e) => setForm({ ...form, unlockDate: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-snow border border-wine/30 focus:ring-2 focus:ring-wine outline-none"
              />
            </div>
          </div>

          {/* Contenidos multimedia */}
          <div className="border-t border-wine/20 pt-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Upload size={18} className="text-wine" />
                <span className="font-serif font-bold text-wine-dark">
                  Contenidos del día
                </span>
              </div>
              <div className="flex gap-2">
                {['text', 'photo', 'audio', 'video'].map((type) => (
                  <button
                    key={type}
                    onClick={() => addContent(type as ContentType)}
                    className="flex items-center gap-2 px-3 py-2 rounded-xl bg-snow border border-wine/30 text-xs font-medium text-wine-dark hover:bg-wine/10 transition-all"
                  >
                    {TYPE_ICONS[type as ContentType]} {TYPE_LABELS[type as ContentType]}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              {form.contents.map((item, index) => (
                <ContentEditorItem
                  key={item.id}
                  item={item}
                  index={index}
                  total={form.contents.length}
                  updateContent={updateContent}
                  removeContent={removeContent}
                  moveContent={moveContent}
                />
              ))}
            </div>

            {form.contents.length === 0 && (
              <p className="text-xs text-wine-dark/40 text-center font-handwritten py-4">
                Añade contenidos para este día
              </p>
            )}
          </div>

          {/* Acciones */}
          <div className="flex flex-col sm:flex-row gap-3 pt-6 border-t border-wine/20">
            <button
              onClick={handleReset}
              disabled={!hasEdits}
              className="flex-1 py-3 rounded-xl border border-wine/30 text-wine-dark font-medium hover:bg-wine/10 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Restablecer día
            </button>
            <button
              onClick={handleSave}
              disabled={saving}
              className="flex-1 py-3 rounded-xl bg-wine text-snow font-serif font-bold hover:bg-wine-dark transition-all shadow-lg disabled:opacity-60 flex items-center justify-center gap-2"
            >
              <Save size={18} /> {saving ? 'Guardando...' : 'Guardar cambios'}
            </button>
            <button
              onClick={() => setPreviewOpen(true)}
              className="flex-1 py-3 rounded-xl border border-gold/30 text-gold font-medium hover:bg-gold/10 transition-all"
            >
              <Eye size={18} /> Previsualizar
            </button>
          </div>
        </form>

        {/* Previsualización del día */}
        {previewOpen && (
          <div className="fixed inset-0 z-[110] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setPreviewOpen(false)}>
            <div className="bg-cream rounded-2xl p-6 md:p-10 shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto relative">
              <button
                onClick={() => setPreviewOpen(false)}
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-wine text-snow flex items-center justify-center hover:bg-wine-dark"
              >
                <X size={18} />
              </button>
              <h3 className="text-lg font-serif text-wine-dark font-bold mb-4">
                Previsualización: Día {form.id}
              </h3>
              <LoveLetter message={form.message} isOpen={true} onToggle={() => {}} />
              {form.contents.map((item: ContentItem) => {
                if (item.type === 'photo' && item.url) {
                  return (
                    <div key={item.id} className="my-4">
                      <PolaroidPhoto url={item.url} caption={item.caption} title={item.title} />
                    </div>
                  )
                }
                if (item.type === 'audio' && item.url) {
                  return (
                    <div key={item.id} className="my-4">
                      <VintageAudioPlayer url={item.url} title={item.title} caption={item.caption} />
                    </div>
                  )
                }
                if (item.type === 'video' && item.url) {
                  return (
                    <div key={item.id} className="my-4">
                      <VideoPlayer url={item.url} title={item.title} caption={item.caption} />
                    </div>
                  )
                }
                return null
              })}
            </div>
          </div>
        )}
      </motion.div>
    </motion.div>
  )
}

// Subcomponente para editar un elemento de contenido individual
interface ContentEditorItemProps {
  item: ContentItem
  index: number
  total: number
  updateContent: (id: string, updates: Partial<ContentItem>) => void
  removeContent: (id: string) => void
  moveContent: (id: string, direction: 'up' | 'down') => void
}

function ContentEditorItem({
  item,
  index,
  total,
  updateContent,
  removeContent,
  moveContent,
}: ContentEditorItemProps) {
  const [type, setType] = useState<ContentType>(item.type as ContentType)

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target
    if (name === 'type') {
      setType(value as ContentType)
      updateContent(item.id, { type: value as ContentType, url: '', caption: '' })
    } else {
      updateContent(item.id, { [name]: value })
    }
  }

  const isUrlType =
    type === 'photo' || type === 'audio' || type === 'video'

  return (
    <motion.div
      className="flex flex-col sm:flex-row gap-3 items-start p-4 rounded-2xl bg-snow/50 border border-wine/10"
    >
      <div className="flex items-center gap-2 text-xs font-medium text-wine-dark/70 mb-1">
        {TYPE_ICONS[type]} {TYPE_LABELS[type]}
      </div>

      <select
        name="type"
        value={type}
        onChange={handleChange}
        className="w-full sm:w-auto px-3 py-2 rounded-lg bg-snow border border-wine/20 text-xs focus:ring-2 focus:ring-wine outline-none"
      >
        {['text', 'photo', 'audio', 'video'].map((t) => (
          <option key={t} value={t}>
            {TYPE_LABELS[t as ContentType]}
          </option>
        ))}
      </select>

      {isUrlType ? (
        <div className="flex-1 flex gap-2">
          <input
            name="url"
            value={item.url ?? ''}
            onChange={handleChange}
            placeholder="https://cdn.discordapp.com/.../archivo.jpg"
            className="flex-1 px-3 py-2 rounded-lg bg-snow border border-wine/20 text-xs focus:ring-2 focus:ring-wine outline-none"
          />
          <button
            onClick={() => removeContent(item.id)}
            className="w-8 h-8 rounded-lg bg-pink/10 text-pink flex items-center justify-center hover:bg-pink/20 transition-colors"
          >
            <Trash2 size={16} />
          </button>
        </div>
      ) : (
        <input
          name="title"
          value={item.title ?? ''}
          onChange={handleChange}
          placeholder="Título"
          className="flex-1 px-3 py-2 rounded-lg bg-snow border border-wine/20 text-xs focus:ring-2 focus:ring-wine outline-none"
        />
      )}

      <input
        name="caption"
        value={item.caption ?? ''}
        onChange={handleChange}
        placeholder="Frase manuscrita (opcional)"
        className="w-full px-3 py-2 rounded-lg bg-snow border border-wine/20 text-xs focus:ring-2 focus:ring-wine outline-none"
      />

      <div className="flex items-center gap-1">
        <button
          onClick={() => moveContent(item.id, 'up')}
          disabled={index === 0}
          className="w-7 h-7 rounded bg-wine/20 text-wine-dark text-[10px] flex items-center justify-center hover:bg-wine/30 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        >
          ▲
        </button>
        <button
          onClick={() => moveContent(item.id, 'down')}
          disabled={index === total - 1}
          className="w-7 h-7 rounded bg-wine/20 text-wine-dark text-[10px] flex items-center justify-center hover:bg-wine/30 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        >
          ▼
        </button>
      </div>
    </motion.div>
  )
}
