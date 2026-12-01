/**
 * COMPONENTE AdminLogin (Pantalla de acceso de administrador)
 * ------------------------------------------------------------
 * Protege el panel de administración con contraseña.
 * La contraseña no se guarda en texto plano: se compara su hash SHA-256
 * con el hash almacenado en src/data/calendar.ts.
 *
 * Contraseña por defecto: navidad2026
 * Se puede cambiar desde el panel de administración una vez dentro.
 */

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Lock, ArrowRight } from 'lucide-react'
import { useApp } from '../../context/AppContext'

export function AdminLogin() {
  const { login } = useApp()
  const [password, setPassword] = useState<string>('')
  const [error, setError] = useState<boolean>(false)
  const [loading, setLoading] = useState<boolean>(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(false)
    const ok = await login(password)
    setLoading(false)
    if (!ok) {
      setError(true)
    }
  }

  return (
    <div className="flex items-center justify-center min-h-screen p-6 bg-night/50">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md bg-cream/90 backdrop-blur-md rounded-3xl p-8 md:p-12 shadow-2xl border border-wine/20"
      >
        <div className="text-center mb-8">
          <div className="w-14 h-14 rounded-full bg-wine flex items-center justify-center mx-auto mb-4">
            <Lock size={24} className="text-snow" />
          </div>
          <h2 className="text-2xl font-serif text-wine-dark font-bold mb-2">
            Panel de Administración
          </h2>
          <p className="text-wine-dark/60 font-handwritten">
            Acceso solo para el administrador ❤️
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-wine-dark mb-1">
              Contraseña de administración
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full px-4 py-3 rounded-xl bg-snow border border-wine/30 focus:ring-2 focus:ring-wine outline-none transition-all"
              placeholder="Escribe la contraseña"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 rounded-xl bg-wine text-snow font-serif text-lg font-bold hover:bg-wine-dark transition-all shadow-lg disabled:opacity-60 flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <span className="animate-spin">⏳</span> Accediendo...
              </>
            ) : (
              <>
                Entrar <ArrowRight size={20} />
              </>
            )}
          </button>

          {error && (
            <p className="text-sm text-pink font-handwritten text-center animate-bounce">
              Contraseña incorrecta. Inténtalo de nuevo.
            </p>
          )}

          <p className="text-[11px] text-wine-dark/40 text-center font-handwritten mt-4">
            Contraseña por defecto: navidad2026
          </p>
        </form>
      </motion.div>
    </div>
  )
}
