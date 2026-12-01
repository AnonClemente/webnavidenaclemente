/**
 * COMPONENTE AdminPanel (Panel de administración principal)
 * ------------------------------------------------------------
 * Muestra las 24 tarjetas de días en una cuadrícula. Cada tarjeta tiene su
 * estado, un botón para editar el día y un botón para restablecerlo.
 *
 * Incluye botones para subir/cargar los datos a Google Cloud Firestore
 * (si se ha configurado Firebase en src/firebase/config.ts).
 *
 * Solo es accesible si el administrador ha iniciado sesión (AppContext).
 */

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Lock, Edit, ArrowRight, Trash2, Heart, Plus, Upload, Cloud, Star } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import {
  useAdminData,
  createEmptyContent,
} from '../../hooks/useAdminData'
import type { DayContent } from '../../types/calendar'
import { AdminLogin } from './AdminLogin'
import { DayEditor } from './DayEditor'

export function AdminPanel() {
  const { isAdmin, logout } = useApp()
  const {
    allDays,
    addContentToDay,
    resetDay,
    resetAll,
    hasEdits,
    uploadToFirestore,
    firestoreStatus,
    isFirebaseReady,
  } = useAdminData()
  const [editingDayId, setEditingDayId] = useState<number | null>(null)

  if (!isAdmin) {
    return <AdminLogin />
  }

  return (
    <div className="min-h-screen bg-night p-4 md:p-8 text-snow">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-serif font-bold text-wine-dark mb-1">
            Panel de Administración
          </h1>
          <p className="text-wine-dark/60 font-handwritten">
            Gestiona los 24 días del calendario ❤️
          </p>
        </div>
        <div className="flex items-center gap-3">
          {isFirebaseReady ? (
            <>
              <button
                onClick={uploadToFirestore}
                disabled={firestoreStatus === 'syncing'}
                className="flex items-center gap-2 px-4 py-2 rounded-xl border border-gold/30 text-gold font-medium hover:bg-gold/10 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {firestoreStatus === 'syncing' ? (
                  <>
                    <Cloud className="animate-spin" size={16} /> Subiendo...
                  </>
                ) : (
                  <>
                    <Upload size={16} className="mr-2" /> Subir a Firestore
                  </>
                )}
              </button>
              <span className="text-[10px] {firestoreStatus === 'synced' ? 'text-gold' : 'text-wine-dark/40'} font-handwritten uppercase tracking-wider">
                Firestore: {firestoreStatus === 'synced' ? 'conectado' : firestoreStatus === 'error' ? 'error' : 'listo'}
              </span>
            </>
          ) : (
            <span className="text-[10px] text-wine-dark/40 font-handwritten uppercase tracking-wider">
              Firestore no configurado (usa datos locales)
            </span>
          )}
          <button
            onClick={() => resetAll()}
            className="px-4 py-2 rounded-xl border border-pink/30 text-pink text-sm font-medium hover:bg-pink/10 transition-all"
          >
            <Trash2 size={16} className="mr-2" /> Restablecer todo
          </button>
          <button
            onClick={logout}
            className="px-4 py-2 rounded-xl bg-wine text-snow text-sm font-medium hover:bg-wine-dark transition-all"
          >
            <ArrowRight size={16} className="mr-2" /> Salir
          </button>
        </div>
      </header>

      {/* Barra de estado */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
        <StatCard
          label="Días totales"
          value={allDays.length}
          icon={<Lock size={20} />}
          color="text-wine-dark"
        />
        <StatCard
          label="Días especiales"
          value={allDays.filter((d) => d.isSpecial).length}
          icon={<Star size={20} />}
          color="text-gold"
        />
        <StatCard
          label="Contenidos"
          value={allDays.reduce((sum, d) => sum + d.contents.length, 0)}
          icon={<Plus size={20} />}
          color="text-pink"
        />
        <StatCard
          label="Edits guardados"
          value={hasEdits ? 'Sí' : 'No'}
          icon={<Heart size={20} />}
          color={hasEdits ? 'text-gold' : 'text-wine-dark/40'}
        />
      </div>

      {/* Cuadrícula de días */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {allDays.map((day) => (
          <DayAdminCard
            key={day.id}
            day={day}
            onEdit={() => setEditingDayId(day.id)}
            onReset={() => resetDay(day.id)}
            onAddEmptyContent={() => {
              const item = createEmptyContent('text')
              addContentToDay(day.id, item)
            }}
          />
        ))}
      </div>

      {/* Editor de día (modal) */}
      {editingDayId && (
        <DayEditor
          dayId={editingDayId}
          onClose={() => setEditingDayId(null)}
          onSaved={() => setEditingDayId(null)}
        />
      )}
    </div>
  )
}

function StatCard({
  label,
  value,
  icon,
  color,
}: {
  label: string
  value: number | string
  icon: React.ReactNode
  color: string
}) {
  return (
    <div className="bg-cream/10 backdrop-blur rounded-2xl p-5 border border-wine/20 shadow-lg">
      <div className="flex items-center gap-3 mb-3">
        <div className="w-8 h-8 rounded-xl bg-wine/20 flex items-center justify-center">
          {icon}
        </div>
        <span className={`font-serif font-bold ${color}`}>{value}</span>
      </div>
      <p className="text-xs text-wine-dark/50 font-handwritten uppercase tracking-wider">
        {label}
      </p>
    </div>
  )
}

function DayAdminCard({
  day,
  onEdit,
  onReset,
  onAddEmptyContent,
}: {
  day: DayContent
  onEdit: () => void
  onReset: () => void
  onAddEmptyContent: () => void
}) {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className="bg-cream/10 backdrop-blur-md rounded-2xl p-5 border border-wine/20 shadow-lg hover:shadow-[0_0_30px_rgba(201,162,39,0.2)] transition-all"
    >
      <div className="flex items-center justify-between mb-3">
        <div
          className={`w-8 h-8 rounded-full flex items-center justify-center font-serif font-bold text-xs shadow-md ${
            day.isSpecial ? 'bg-gold text-snow' : 'bg-wine text-snow'
          }`}
        >
          {day.id}
        </div>
        {day.isSpecial && (
          <span className="text-[10px] text-gold font-bold uppercase tracking-wider">
            especial
          </span>
        )}
      </div>

      <h3 className="font-serif text-wine-dark font-medium text-sm mb-2 truncate">
        {day.title}
      </h3>

      <p className="text-[11px] text-wine-dark/50 font-handwritten italic line-clamp-2 mb-4">
        {day.message}
      </p>

      <div className="flex items-center gap-2 text-[10px] text-wine-dark/40 mb-4">
        <span>Desbloqueo: {day.unlockDate}</span>
        <span className="hidden sm:inline">•</span>
        <span>{day.contents.length} contenido{day.contents.length !== 1 ? 's' : ''}</span>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <button
          onClick={onEdit}
          className="flex items-center justify-center gap-2 py-2 rounded-xl bg-wine text-snow text-xs font-medium hover:bg-wine-dark transition-colors"
        >
          <Edit size={14} /> Editar
        </button>
        <button
          onClick={onReset}
          className="flex items-center justify-center gap-2 py-2 rounded-xl border border-wine/30 text-wine-dark text-xs font-medium hover:bg-wine/10 transition-colors"
        >
          <Trash2 size={14} /> Reset
        </button>
        <button
          onClick={onAddEmptyContent}
          className="flex items-center justify-center gap-2 py-2 rounded-xl border border-gold/30 text-gold text-xs font-medium hover:bg-gold/10 transition-colors"
        >
          <Plus size={14} /> Añadir
        </button>
      </div>
    </motion.div>
  )
}
