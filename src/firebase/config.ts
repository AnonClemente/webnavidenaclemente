/**
 * CONFIGURACIÓN DE FIREBASE
 * ------------------------------------------------------------
 * Este archivo inicializa Firebase (Google Cloud) para usar Firestore como
 * base de datos donde se guardan los contenidos de los 24 días.
 *
 * PLAN GRATUITO: Firestore tiene un nivel gratuito generoso (suficiente para este proyecto).
 * No excederás los límites con 24 días y pocas fotos/audios/vídeos (los archivos
 * siguen yendo a Discord; Firestore solo guarda texto y metadatos).
 *
 * ⚠️ PASOS PARA CONECTAR (lea README.md):
 *  1. Ve a https://console.firebase.google.com y crea un proyecto.
 *  2. Activa Firestore Database (modo prueba o con reglas de seguridad).
 *  3. En Configuración del proyecto > Tus apps, añade una app Web y copia la
 *     configuración (apiKey, authDomain, projectId, etc.).
 *  4. Pega esos valores aquí debajo en `firebaseConfig`.
 *  5. Despliega en GitHub Pages.
 *
 * ⚠️ SEGURIDAD:
 *  - apiKey, projectId, etc. NO son secretos: Firebase está diseñado para usarse
 *    desde el frontend y la protección real la dan las Reglas de Seguridad de Firestore.
 *  - NUNCA subas claves privadas de cuenta de servicio (service account) al frontend.
 */

import { initializeApp, getApps, type FirebaseApp } from 'firebase/app'
import { getFirestore, type Firestore } from 'firebase/firestore'

// ⚠️ RELLENA ESTOS VALORES con los de tu proyecto Firebase.
const firebaseConfig = {
  apiKey: 'TU_API_KEY',
  authDomain: 'TU_PROYECTO.firebaseapp.com',
  projectId: 'TU_PROYECTO_ID',
  storageBucket: 'TU_PROYECTO.appspot.com',
  messagingSenderId: '',
  appId: 'TU_APP_ID',
}

let app: FirebaseApp | null = null

// Devuelve la app de Firebase solo si el usuario ha rellenado la configuración.
// Si no está configurada, devuelve null y la app usa datos locales (funciona igual).
export function getFirebaseApp(): FirebaseApp | null {
  if (app) return app
  const configured =
    firebaseConfig.apiKey &&
    firebaseConfig.apiKey !== 'TU_API_KEY' &&
    firebaseConfig.projectId &&
    firebaseConfig.projectId !== 'TU_PROYECTO_ID'

  if (configured) {
    if (getApps().length === 0) {
      app = initializeApp(firebaseConfig)
    } else {
      app = getApps()[0]
    }
  }
  return app
}

// Devuelve la base de datos Firestore (o null si Firebase no está configurado)
export function getDb(): Firestore | null {
  const app = getFirebaseApp()
  return app ? getFirestore(app) : null
}

// Indica si Firebase está listo para usarse
export function isFirebaseReady(): boolean {
  return getFirebaseApp() !== null
}
