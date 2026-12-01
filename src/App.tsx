/**
 * COMPONENTE App (Componente raíz)
 * ------------------------------------------------------------
 * Orquesta las pantallas de la aplicación:
 * - welcome: pantalla de bienvenida (mensaje romántico, botón de entrar).
 * - calendar: calendario de Adviento con las 24 tarjetas.
 * - admin: panel de administración (protegido con contraseña).
 *
 * Gestiona:
 * - Fecha desde Internet para el desbloqueo de días.
 * - Sonido y música (encendido/apagado).
 * - Nieve y estrellas de fondo.
 * - Progreso de días abiertos (guardado en localStorage).
 * - Efectos de sonido al abrir regalos y pulsar botones.
 */

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, Heart } from 'lucide-react'
import { useApp } from './context/AppContext'
import { useCalendar } from './hooks/useCalendar'
import { useLocalStorage } from './hooks/useLocalStorage'
import { calendarData, lockedMessages } from './data/calendar'
import { WelcomeScreen } from './components/WelcomeScreen'
import { Calendar } from './components/Calendar'
import { AdminPanel } from './components/admin/AdminPanel'
import { Snowfall } from './components/Snowfall'
import { Stars } from './components/Stars'
import { Hearts } from './components/Hearts'

type View = 'welcome' | 'calendar' | 'admin'

// Efecto de sonido sencillo (Web Audio API). No depende de archivos externos.
function playSound(type: string) {
  try {
    const AudioCtx =
      window.AudioContext ||
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (window as any).webkitAudioContext
    if (!AudioCtx) return
    const ctx = new AudioCtx()
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.connect(gain)
    gain.connect(ctx.destination)
    const now = ctx.currentTime
    if (type === 'open') {
      osc.type = 'sine'
      osc.frequency.setValueAtTime(520, now)
      osc.frequency.exponentialRampToValueAtTime(1040, now + 0.15)
      gain.gain.setValueAtTime(0.12, now)
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.25)
      osc.start(now)
      osc.stop(now + 0.25)
    } else if (type === 'click') {
      osc.type = 'square'
      osc.frequency.setValueAtTime(350, now)
      gain.gain.setValueAtTime(0.06, now)
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.1)
      osc.start(now)
      osc.stop(now + 0.1)
    } else {
      osc.type = 'triangle'
      osc.frequency.setValueAtTime(700, now)
      osc.frequency.exponentialRampToValueAtTime(1400, now + 0.2)
      gain.gain.setValueAtTime(0.12, now)
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.3)
      osc.start(now)
      osc.stop(now + 0.3)
    }
  } catch {
    // ignorar si el navegador no permite audio
  }
}

export function App() {
  useApp()
  const { progress, setProgress, load, save } = useLocalStorage()
  const {
    days,
    unlockedIds,
    openedDays,
    openedCount,
    openDay,
    internetDate,
    dateLoading,
  } = useCalendar(calendarData)

  // Pantalla actual de la app
  const [view, setView] = useState<View>('welcome')

  // Cargar progreso guardado al iniciar
  useEffect(() => {
    load()
  }, [load])

  // Entrar al calendario desde la bienvenida
  const handleEnter = () => {
    playSound('success')
    setView('calendar')
  }

  // Abrir el panel de administración
  const handleOpenAdmin = () => {
    setView('admin')
  }

  // Volver al calendario desde el admin
  const handleBackToCalendar = () => {
    setView('calendar')
  }

  // Alternar sonido
  const toggleSound = () => {
    const next = !progress.soundOn
    setProgress({ ...progress, soundOn: next })
    save({ ...progress, soundOn: next })
  }

  // Alternar nieve
  const toggleSnow = () => {
    const next = !progress.snowOn
    setProgress({ ...progress, snowOn: next })
    save({ ...progress, snowOn: next })
  }


  return (
    <div className="min-h-screen w-full bg-night text-snow selection:bg-wine selection:text-snow">
      {/* Noche estrellada de fondo */}
      <Stars enabled={progress.snowOn !== false} />
      {/* Nieve cayendo */}
      <Snowfall enabled={progress.snowOn !== false} />

      <AnimatePresence mode="wait">
        {view === 'welcome' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="h-screen"
            key="welcome"
          >
            <WelcomeScreen
              onEnter={handleEnter}
              snowOn={progress.snowOn}
              toggleSnow={toggleSnow}
            />
            {/* Botón rápido de administración (esquina superior izquierda) */}
            <button
              onClick={handleOpenAdmin}
              className="absolute top-6 left-6 z-[60] w-10 h-10 rounded-full bg-wine/80 backdrop-blur text-snow flex items-center justify-center text-xs font-bold hover:bg-wine transition-all shadow-lg"
              title="Panel de administración"
            >
              ⚙️
            </button>
          </motion.div>
        )}
        {view === 'calendar' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="h-screen flex flex-col"
            key="calendar"
          >
            <header className="px-6 py-5 flex flex-col md:flex-row md:items-center justify-between gap-3 bg-night/80 backdrop-blur-md border-b border-wine/20">
              <div className="flex items-center gap-2">
                <Heart size={20} className="text-pink" />
                <h1 className="font-serif text-xl font-bold text-wine-dark">
                  Calendario de Adviento
                </h1>
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={handleOpenAdmin}
                  className="text-xs font-medium text-wine-dark/70 hover:text-wine underline underline-offset-2"
                >
                  Panel admin ⚙️
                </button>
                <button
                  onClick={toggleSound}
                  className="w-8 h-8 rounded-full bg-wine/80 text-snow flex items-center justify-center text-xs hover:bg-wine transition-all"
                >
                  {progress.soundOn ? '🔊' : '🔇'}
                </button>
              </div>
            </header>

            <main className="flex-1 overflow-y-auto pb-10">
              <Calendar
                days={days}
                unlockedIds={unlockedIds}
                openedDays={openedDays}
                openDay={openDay}
                lockedMessages={lockedMessages}
                soundOn={progress.soundOn}
                playEffect={playSound}
                internetDate={internetDate}
                dateLoading={dateLoading}
              />
            </main>
          </motion.div>
        )}
        {view === 'admin' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            key="admin"
            className="h-screen flex flex-col"
          >
            <header className="px-6 py-5 bg-night/80 backdrop-blur-md border-b border-wine/20 flex items-center justify-between">
              <button
                onClick={handleBackToCalendar}
                className="flex items-center gap-2 text-wine-dark/70 hover:text-wine font-medium"
              >
                <ArrowLeft size={18} className="text-wine" /> Volver al calendario
              </button>
              <span className="text-xs text-gold font-bold bg-gold/10 px-2 py-1 rounded">
                MODO ADMINISTRADOR
              </span>
            </header>
            <main className="flex-1 overflow-y-auto pb-10">
              <AdminPanel />
            </main>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Corazones flotantes cuando se han descubierto todas las sorpresas */}
      <Hearts active={openedCount >= 24} />

      {/* Indicador pequeño de fuente de fecha (solo en modo desarrollo/útil) */}
      {internetDate && (
        <div className="fixed bottom-2 right-2 z-[40] text-[10px] bg-wine/80 backdrop-blur text-snow/80 px-2 py-1 rounded">
          Fecha: {internetDate.source === 'internet' ? '🌐 Internet' : '💻 Dispositivo'}
        </div>
      )}
    </div>
  )
}
