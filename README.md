# 🎄❤️ Calendario de Adviento Romántico

Una web completa, visual y emotiva para contar los 24 días hasta Navidad con tu pareja. Diseñada para regalar, sorprender y emocionar. Pensada para que sea fácil de personalizar aunque no sepas programar.

---

## ¿Qué incluye esta web?

| Característica | Descripción |
|---|---|
| 🎁 24 días | Una tarjeta por cada día del 1 al 24 de diciembre. |
| 🔓 Desbloqueo automático | Cada día se abre según la fecha real del dispositivo. |
| 💌 Cartas de amor | Mensaje romántico por día con animación de escritura y sobre que se abre. |
| 📸 Fotos estilo Polaroid | Bordes blancos, sombra realista, frase manuscrita, ampliable al pulsar. |
| 🎵 Audios | Reproductor vintage con ondas animadas, play/pausa y volumen. |
| 🎬 Vídeos | Reproductor personalizado dentro de una tarjeta decorativa. |
| 🎨 Panel de administración | Edita cada día, añade contenidos, cambia orden, fechas y contraseña. Protegido con contraseña. |
| ❄️ Ambientación | Nieve cayendo, estrellas titilantes, corazones flotantes, luces. |
| 🔊 Sonido y música | Botones para activar/desactivar efectos de sonido y música de fondo. |
| 📱 Responsive | Funciona perfectamente en móvil, tablet y ordenador. |
| 💾 Base de datos opcional | Todo vive en el código (`src/data/calendar.ts`) y en el navegador (localStorage). Puedes conectar opcionalmente Google Cloud Firestore (nivel gratuito) para guardar los cambios en la nube. |

---

## 🚀 Empezar en 5 minutos (instalación local)

Requisitos: tener instalado [Node.js](https://nodejs.org/) (versión 18 o superior).

1. Abre una terminal en la carpeta del proyecto:

```bash
cd "C:\Users\david\Desktop\web 2"
```

2. Instala las dependencias:

```bash
npm install
```

3. Inicia el servidor de desarrollo:

```bash
npm run dev
```

Se abrirá automáticamente en tu navegador: http://localhost:5173

- **Pantalla de bienvenida**: mensaje romántico y botón "Descubrir nuestra Navidad".
- **Panel de administración**: pulsa el engranaje ⚙️ (arriba a la izquierda). Contraseña por defecto: `navidad2026`.

---

## 🎨 Cómo personalizar cada día (sin tocar código complejo)

Todo el contenido de los 24 días vive en un único archivo:

```
src/data/calendar.ts
```

### Estructura de un día

```ts
{
  id: 1,
  title: 'Título del día',
  message: 'Tu mensaje romántico aquí. ❤️',
  isSpecial: false,   // pon true solo en el día 24
  unlockDate: '2026-12-01', // fecha en que se desbloquea
  contents: [
    { id: 'd1-c1', type: 'text', title: 'Carta', order: 1 },
    { id: 'd1-c2', type: 'photo', title: 'Foto', url: 'ENLACE', caption: 'Frase', order: 2 },
    { id: 'd1-c3', type: 'audio', title: 'Audio', url: 'ENLACE', caption: 'Frase', order: 3 },
    { id: 'd1-c4', type: 'video', title: 'Vídeo', url: 'ENLACE', caption: 'Frase', order: 4 },
  ],
}
```

### Tipos de contenido (`type`)

| Tipo | Qué muestra | Campo `url` |
|---|---|---|
| `text` | Carta de amor con escritura animada | no necesita |
| `photo` | Foto estilo Polaroid (ampliable) | enlace a imagen |
| `audio` | Reproductor vintage de audio | enlace a MP3/WAV |
| `video` | Vídeo en tarjeta decorativa | enlace a MP4 |

### Cómo poner tus propias fotos, audios y vídeos

1. Sube tu archivo a **Discord** (arrástralo a un chat privado o canal).
2. Haz clic derecho sobre el archivo subido → "Copiar enlace del mensaje" o abre el archivo y copia la URL directa (`https://cdn.discordapp.com/attachments/...`).
3. Pega ese enlace en el campo `url` del contenido correspondiente en `src/data/calendar.ts`.
4. Guarda el archivo y refresca la página.

> ⚠️ Los enlaces de ejemplo que vienen por defecto (`https://cdn.discordapp.com/attachments/placeholder/...`) no funcionan hasta que los replaces por los tuyos. Si falla una imagen, se muestra un aviso bonito en su lugar.

### Música de fondo

En el mismo archivo `src/data/calendar.ts` verás `appConfig.musicUrl`. Pon ahí el enlace a un MP3 (también puede estar en Discord) y la sonará al entrar. Si lo dejas vacío, se desactiva la música.

---

## 🔐 Panel de administración

Desde la web, pulsa el engranaje ⚙️ (arriba a la izquierda).

- Contraseña por defecto: `navidad2026`
- Desde el panel puedes:
  - Editar título, mensaje, fecha de desbloqueo y día especial de cada uno de los 24 días.
  - Añadir, editar, eliminar y reordenar contenidos (texto, fotos, audios, vídeos).
  - Previsualizar cómo verá tu pareja cada día.
  - Cambiar la contraseña de administración.
  - Restablecer un día o todos los días a los valores originales.

### ¿Dónde se guardan los cambios?

Como **no usamos base de datos**, las ediciones del panel se guardan en el **localStorage del navegador** (almacenamiento local). Eso significa:

- ✅ Los cambios persisten si recargas la página en el mismo navegador.
- ⚠️ Si abres la web desde otro móvil/navegador, o borras los datos del sitio, volverán los datos originales del código (`src/data/calendar.ts`).

Si quieres que un cambio sea permanente para todas las personas, edita directamente `src/data/calendar.ts` y vuelve a desplegar.

### Conectar Google Cloud Firestore (opcional)

Si quieres que las ediciones del panel de administración se guarden también en la nube (para que persistan aunque se borre el localStorage o se abra desde otro navegador), puedes conectar Firestore del plan gratuito de Google Cloud.

**1. Crea el proyecto en Firebase**
- Ve a https://console.firebase.google.com y crea un proyecto.
- Activa **Firestore Database** (modo prueba o con reglas de seguridad).

**2. Añade una app Web y copia la configuración**
- En Configuración del proyecto > Tus apps, añade una app Web (`</>`).
- Copia los valores: `apiKey`, `authDomain`, `projectId`, `storageBucket`, `messagingSenderId`, `appId`.

**3. Pega la configuración en el proyecto**
- Abre `src/firebase/config.ts` y rellena el objeto `firebaseConfig` con esos valores.
- `apiKey` y `projectId` no son secretos: Firebase está diseñado para usarse desde el frontend, y la protección real la dan las Reglas de Seguridad de Firestore (archivo `firestore.rules`).
- **Nunca** subas claves privadas de cuenta de servicio al frontend.

**4. Despliega las reglas de Firestore**
- Desde la consola de Firebase > Firestore Database > Reglas, pega el contenido de `firestore.rules` y publícalo.
- Estas reglas permiten leer los días a cualquiera, pero solo permiten escribir a usuarios autenticados (`request.auth != null`).

**5. Usa el panel de administración**
- En la web, abre el panel (⚙️) y pulsa **Subir a Firestore** para enviar los 24 días a la nube.
- Si Firebase no está configurado, el botón no aparece y la app sigue funcionando con los datos locales de `src/data/calendar.ts`.

> Firestore tiene un nivel gratuito muy generoso: con 24 días y metadatos de texto no llegarás cerca de los límites. Los archivos (fotos, audios, vídeos) siguen alojados en Discord; Firestore solo guarda texto y metadatos.

---

## 🔓 Cómo funciona el desbloqueo por fecha

Cada día tiene un campo `unlockDate` (formato `YYYY-MM-DD`). La web lee la fecha actual y desbloquea un día solo cuando su fecha ha llegado o ya pasó.

### Fecha desde Internet (recomendado)

Para que nadie pueda saltarse días cambiando el reloj del dispositivo, la web intenta obtener la fecha de Internet antes de decidir qué días están desbloqueados:

1. Intenta consultar una API de hora pública (por ejemplo `worldtimeapi.org`).
2. Si falla (sin Internet o la API no responde), usa la fecha del dispositivo como respaldo.
3. Guarda la fecha obtenida en caché durante 5 minutos para no depender de la red constantemente.

Puedes verificar que está usando Internet mirando el distintivo debajo del título del calendario: **Fecha sincronizada con Internet 🌐** (o **Fecha del dispositivo 💻** si usa el respaldo).

- Los días anteriores siguen disponibles aunque ya hayan pasado.
- Los días futuros están bloqueados con un candado y un mensaje romántico aleatorio.
- El día 24 es la sorpresa especial final.

> ⚠️ Nota: como es una web estática sin servidor propio, la validación sigue ocurriendo en el navegador. Un usuario muy avanzado podría bloquear la petición a Internet, pero es mucho más difícil que cambiar el reloj del dispositivo.

---

## 📦 Generar la versión para publicar en Internet

Para publicar la web (que no dependa de tu ordenador encendido):

```bash
npm run build
```

Esto genera una carpeta `dist/` con la web lista para subir.

### Desplegar en GitHub Pages (recomendado)

1. Crea un repositorio en GitHub y sube el código del proyecto (incluye la carpeta `dist` o usa GitHub Actions para construirla).
2. Ve a **Settings > Pages** del repositorio.
3. En "Build and deployment", elige la rama `main` y la carpeta `/dist` (o `/root` si subiste la carpeta dist).
4. Guarda y espera un momento: GitHub te dará un enlace como `https://tuusuario.github.io/tu-repositorio/`.

Tu pareja podrá entrar desde su móvil mediante ese enlace.

> Si conectaste Firestore, recuerda que `apiKey` y `projectId` van en el frontend (es normal en Firebase) y que las reglas de seguridad (`firestore.rules`) deben estar publicadas en la consola de Firebase para que los datos estén protegidos.

### Otras opciones gratuitas

- **Vercel**: conecta tu repositorio de GitHub y despliega automáticamente.
- **Netlify**: arrastra la carpeta `dist` al panel de Netlify Drop.

---

---

## 🗂️ Estructura del proyecto

```
web 2/
├── index.html              # Punto de entrada (HTML)
├── package.json            # Dependencias y scripts
├── vite.config.ts          # Configuración de Vite
├── tailwind.config.js      # Colores, fuentes y tema de Tailwind
├── tsconfig.json           # Configuración de TypeScript
├── postcss.config.js       # Procesador de CSS
├── firestore.rules         # Reglas de seguridad de Firestore (solo si conectas la base de datos)
├── README.md               # Este archivo
├── public/                 # Archivos estáticos (si los hubiera)
└── src/
    ├── main.tsx            # Punto de entrada de React
    ├── App.tsx             # Pantallas principales (welcome, calendar, admin)
    ├── index.css           # CSS base y animaciones personalizadas
    ├── types/
    │   └── calendar.ts     # Tipos de datos (Día, Contenido, Config...)
    ├── data/
    │   └── calendar.ts     # LOS 24 DÍAS Y MENSAJES (edita aquí)
    ├── hooks/
    │   ├── useCalendar.ts  # Lógica de desbloqueo y progreso (fecha desde Internet)
    │   ├── useLocalStorage.ts # Guardado en el navegador
    │   └── useAdminData.ts # Edición y guardado de contenidos del admin
    ├── context/
    │   └── AppContext.tsx  # Autenticación de administrador (hash SHA-256)
    ├── utils/
    │   ├── dateHelpers.ts  # Ayudantes de fecha
    │   ├── internetDate.ts # Fecha obtenida de Internet (con respaldo del dispositivo)
    │   └── messages.ts     # Mensajes aleatorios de días bloqueados
    ├── firebase/
    │   └── config.ts       # Configuración de Firebase/Firestore (rellena con tus datos)
    ├── services/
    │   └── firestore.ts    # Guardado y carga de días en Firestore
    ├── components/
    │   ├── WelcomeScreen.tsx   # Pantalla de bienvenida
    │   ├── Calendar.tsx        # Cuadrícula de 24 días
    │   ├── DayCard.tsx         # Tarjeta individual de un día
    │   ├── DayContent.tsx      # Contenido de un día abierto
    │   ├── LoveLetter.tsx      # Carta con sobre y escritura animada
    │   ├── PolaroidPhoto.tsx   # Foto estilo instantánea
    │   ├── VintageAudioPlayer.tsx # Reproductor de audio vintage
    │   ├── VideoPlayer.tsx     # Reproductor de vídeo
    │   ├── LockedModal.tsx     # Ventana de día bloqueado
    │   ├── ProgressIndicator.tsx # Indicador "X de 24 descubiertas"
    │   ├── Countdown.tsx       # Contador hasta Navidad
    │   ├── MusicToggle.tsx     # Botón de música
    │   ├── SoundToggle.tsx     # Botón de efectos de sonido
    │   ├── Snowfall.tsx        # Nieve cayendo
    │   ├── Stars.tsx           # Estrellas titilantes
    │   └── Hearts.tsx          # Corazones flotantes
    └── components/admin/
        ├── AdminLogin.tsx   # Pantalla de acceso con contraseña
        ├── AdminPanel.tsx   # Listado de días editables (botón Subir a Firestore)
        └── DayEditor.tsx    # Editor detallado de un día
```

---

## ✅ Lista de comprobación antes de publicar

- [ ] Reemplaza los enlaces de ejemplo de `src/data/calendar.ts` por tus propias fotos/audios/vídeos de Discord.
- [ ] Prueba en móvil y ordenador.
- [ ] Abre el panel de administración (⚙️) y cambia la contraseña por defecto (`navidad2026`).
- [ ] Ejecuta `npm run build` para comprobar que no hay errores.
- [ ] (Opcional) Conecta Firestore: rellena `src/firebase/config.ts` y publica `firestore.rules` en Firebase.
- [ ] Sube la carpeta `dist` a GitHub Pages (o Vercel / Netlify).

---

## 🛠️ Comandos útiles

```bash
npm run dev      # Inicia en modo desarrollo (con recarga automática)
npm run build    # Genera la versión final para publicar (carpeta dist/)
npm run preview  # Vista previa local de la versión construida
```

---

Hecho con cariño para una persona especial. ¡Feliz Navidad! ❤️🎄
