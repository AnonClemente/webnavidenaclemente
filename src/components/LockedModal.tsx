/**
 * COMPONENTE LockedModal (Ventana de día bloqueado)
 * ------------------------------------------------------------
 * Se muestra cuando la usuaria intenta abrir un día que aún no ha llegado.
 * Muestra un mensaje romántico aleatorio de espera.
 */

import { motion } from 'framer-motion'
import { Lock, Clock } from 'lucide-react'
import { pickRandomLockedMessage } from '../utils/messages'

interface LockedModalProps {
  isOpen: boolean
  onClose: () => void
  messages: string[]
}

export function LockedModal({ isOpen, onClose, messages }: LockedModalProps) {
  const message = pickRandomLockedMessage(messages)

  if (!isOpen) return null

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.8, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.8, y: 20 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-cream/95 backdrop-blur-md rounded-3xl p-8 md:p-12 shadow-2xl border border-wine/20 max-w-md w-full text-center"
      >
        <div className="w-16 h-16 rounded-full bg-wine/10 flex items-center justify-center mx-auto mb-4 border border-wine/20">
          <Lock size={32} className="text-wine" />
        </div>
        <Clock size={20} className="text-pink mx-auto mb-3" />
        <h3 className="text-xl font-serif text-wine-dark font-medium mb-3">Espera un poquito, amor ❤️</h3>
        <p className="text-wine-dark/80 font-handwritten text-lg italic mb-6">
          "{message}"
        </p>
        <button
          onClick={onClose}
          className="px-6 py-2.5 rounded-full bg-wine text-snow font-medium hover:bg-wine-dark transition-all shadow-md"
        >
          Entendido, esperaré con ganas
        </button>
      </motion.div>
    </motion.div>
  )
}
