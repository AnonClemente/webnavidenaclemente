/**
 * CONTEXTO DE LA APLICACIÓN (AppContext)
 * ------------------------------------------------------------
 * Gestiona el estado global:
 * - Autenticación del administrador (sesión del panel de administración).
 * - Contraseña del administrador: se compara su hash SHA-256, nunca se guarda en texto plano.
 *
 * Contraseña por defecto: navidad2026
 * (su hash SHA-256 está en src/data/calendar.ts y se corrigió aquí).
 */

import { createContext, useContext, useState, useCallback, ReactNode, useEffect } from 'react'
import type { AppConfig } from '../types/calendar'
import { appConfig } from '../data/calendar'

interface AppContextType {
  isAdmin: boolean
  login: (password: string) => Promise<boolean>
  logout: () => void
  config: AppConfig
  setConfig: (next: Partial<AppConfig>) => void
}

const AppContext = createContext<AppContextType | undefined>(undefined)

// Convierte una contraseña en su hash SHA-256 (hexadecimal).
// Nunca guardamos la contraseña escrita, solo su "huella digital".
async function hashPassword(password: string): Promise<string> {
  const encoder = new TextEncoder()
  const data = encoder.encode(password)
  const hashBuffer = await crypto.subtle.digest('SHA-256', data)
  const bytes = Array.from(new Uint8Array(hashBuffer))
  return bytes.map((b) => b.toString(16).padStart(2, '0')).join('')
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [isAdmin, setIsAdmin] = useState<boolean>(false)
  const [config, setConfig] = useState<AppConfig>(appConfig)

  // Verificar si hay una sesión de admin guardada al iniciar
  useEffect(() => {
    const saved = localStorage.getItem('adviento-admin-session')
    if (saved === 'true') {
      setIsAdmin(true)
    }
  }, [])

  const login = useCallback(async (password: string): Promise<boolean> => {
    const hash = await hashPassword(password)
    if (hash === config.adminPasswordHash) {
      setIsAdmin(true)
      localStorage.setItem('adviento-admin-session', 'true')
      return true
    }
    return false
  }, [config.adminPasswordHash])

  const logout = useCallback(() => {
    setIsAdmin(false)
    localStorage.removeItem('adviento-admin-session')
  }, [])

  const setConfigValue = useCallback((next: Partial<AppConfig>) => {
    setConfig((prev) => ({ ...prev, ...next }))
  }, [])

  const value: AppContextType = {
    isAdmin,
    login,
    logout,
    config,
    setConfig: setConfigValue,
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp(): AppContextType {
  const ctx = useContext(AppContext)
  if (!ctx) {
    throw new Error('useApp debe usarse dentro de un AppProvider')
  }
  return ctx
}
