/**
 * COMPONENTE Countdown (Contador hasta Navidad)
 * ------------------------------------------------------------
 * Muestra los días, horas, minutos y segundos que faltan para Navidad.
 * Se actualiza cada segundo en tiempo real.
 */

import { useState, useEffect } from 'react'
import { parseDate, todayStartStr } from '../utils/dateHelpers'

export function Countdown() {
  const [timeLeft, setTimeLeft] = useState<{
    days: number
    hours: number
    minutes: number
    seconds: number
  }>({ days: 0, hours: 0, minutes: 0, seconds: 0 })

  useEffect(() => {
    function update() {
      const today = parseDate(todayStartStr())
      const year = today.getFullYear()
      const christmas = new Date(year, 11, 25)
      const diffMs = christmas.getTime() - today.getTime()

      if (diffMs <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 })
        return
      }

      const totalSeconds = Math.floor(diffMs / 1000)
      const days = Math.floor(totalSeconds / 86400)
      const hours = Math.floor((totalSeconds % 86400) / 3600)
      const minutes = Math.floor((totalSeconds % 3600) / 60)
      const seconds = totalSeconds % 60

      setTimeLeft({ days, hours, minutes, seconds })
    }

    update()
    const interval = setInterval(update, 1000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="flex flex-col items-center justify-center gap-2 text-snow">
      <div className="text-[clamp(1.1rem,4vw,1.5rem)] font-serif italic text-pink/90">
        Faltan para Navidad
      </div>
      <div className="flex gap-2 sm:gap-4">
        <TimeUnit label="Días" value={timeLeft.days} />
        <TimeUnit label="Horas" value={timeLeft.hours} />
        <TimeUnit label="Min" value={timeLeft.minutes} />
        <TimeUnit label="Seg" value={timeLeft.seconds} />
      </div>
    </div>
  )
}

function TimeUnit({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex flex-col items-center">
      <span className="text-[clamp(1.5rem,6vw,2.5rem)] font-bold font-serif tracking-tight drop-shadow-md">
        {String(value).padStart(2, '0')}
      </span>
      <span className="text-xs uppercase tracking-wider text-pink/80">{label}</span>
    </div>
  )
}
