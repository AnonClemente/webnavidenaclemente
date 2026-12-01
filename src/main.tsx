import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './App'
import { AppProvider } from './context/AppContext'
import './index.css'

// React 18: createRoot renderiza la aplicación.
// AppProvider envuelve toda la app para proveer autenticación de admin y configuración.
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AppProvider>
      <App />
    </AppProvider>
  </StrictMode>,
)
