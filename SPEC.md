# SPEC — La Correspondencia de Santa

## 1. Objetivo

**La Correspondencia de Santa** es una aplicación web interactiva con temática navideña que permite a cualquier persona escribir y enviar una carta al Polo Norte y recibir de inmediato una postal personalizada firmada por Santa Claus, además de consultar las cartas enviadas recientemente.

El proyecto está diseñado desde el inicio con una arquitectura limpia y contenedorizada, lista para desplegarse en **Google Cloud Run** y preparada para evolucionar hacia respuestas generadas por IA y persistencia en base de datos.

---

## 2. Stack técnico

- **Framework**: Next.js 15 (App Router, `output: "standalone"`)
- **Lenguaje**: TypeScript (`strict: true`)
- **UI y Estilos**: React 19 + Tailwind CSS v4 (`@tailwindcss/postcss`)
- **API / Backend**: Route Handlers de Next.js (`src/app/api/carta/route.ts`)
- **Contenedorización y Despliegue**: Docker multi-etapa (`node:22-alpine`), puerto `8080`, `HOSTNAME="0.0.0.0"`, configurado para Google Cloud Run

---

## 3. Funcionalidades

### Formulario de envío (`src/app/page.tsx`)
- Tres campos obligatorios:
  - **Tu nombre**
  - **Tu ciudad**
  - **Tu carta para Santa** (límite de **500 caracteres** con contador en vivo `0 / 500`)
- **Chips de sugerencias rápidas**: botones predefinidos que rellenan el texto de la carta con un clic.
- Validación tanto en cliente como en servidor (campos no vacíos y longitud máxima de 500 caracteres).
- Botón **"Enviar carta al Polo Norte"** con estado de carga en el buzón (*"Los elfos están entregando tu carta..."*).

### Postal de Santa (`src/app/page.tsx`, `src/lib/santa.ts`)
- Al recibir la respuesta de `POST /api/carta`, se muestra en la pestaña **"Postal de Santa"** con estética de postal real:
  - Borde perforado tipo sello postal (`.stamp-postcard` y `.stamp-postcard-frame`).
  - Cabecera de correo aéreo del Polo Norte, destinatario (nombre y ciudad) y sello oficial.
  - Cuerpo del mensaje en tipografía manuscrita (`--font-handwriting`).
  - Firma manuscrita **"Santa Claus, Polo Norte"** y matasellos con fecha y hora.

### Cartas recientes (`src/app/page.tsx`, `src/app/api/carta/route.ts`)
- Pestaña **"Cartas recientes"** alimentada por `GET /api/carta`.
- Lista las cartas enviadas recientemente (ordenadas de más reciente a más antigua, con tope de 30 registros en memoria).
- Permite abrir cualquiera de las cartas recientes en la vista de **"Postal de Santa"** mediante el botón **"Ver postal"**.

### Ambiente visual
- Paleta en **rojo oscuro** (`#6e1118`), **verde pino** (`#13382c`) y **dorado** (`#b5852b`) sobre un fondo de **papel de carta antiguo** (`.antique-paper`) con alto contraste.
- Animación sutil de nieve (`src/components/Snowfall.tsx`) implementada exclusivamente con CSS (`transform: translate3d`), `pointer-events-none` y soporte para `prefers-reduced-motion: reduce`.

---

## 4. Estructura de archivos

```text
correspondencia-santa/
├── .dockerignore
├── .gcloudignore
├── .gitignore
├── Dockerfile
├── SPEC.md
├── next.config.ts
├── package.json
├── postcss.config.mjs
├── tsconfig.json
└── src/
    ├── app/
    │   ├── api/
    │   │   └── carta/
    │   │       └── route.ts      # Endpoints GET y POST /api/carta
    │   ├── globals.css           # Tailwind CSS v4, papel antiguo, sello postal y nieve
    │   ├── layout.tsx            # Layout raíz y metadatos en español
    │   └── page.tsx              # Interfaz principal en dos paneles
    ├── components/
    │   └── Snowfall.tsx          # Animación sutil de copos de nieve en CSS
    └── lib/
        └── santa.ts              # generarRespuesta() y almacén en memoria
```

---

## 5. Cómo correr en local

### Requisitos
- Node.js 20+ (probado con Node.js 22+ / v26) y npm.

### Pasos
1. Instalar dependencias:
   ```bash
   npm install
   ```
2. Iniciar el servidor de desarrollo:
   ```bash
   npm run dev
   ```
   *(En Windows PowerShell, si `npm` no está en el `PATH`, anteponer `$env:Path = "C:\Program Files\nodejs;" + $env:Path`.)*
3. Abrir en el navegador:
   ```text
   http://localhost:3000
   ```
4. Verificar tipos y compilación de producción:
   ```bash
   npm run typecheck
   npm run build
   ```

---

## 6. Cómo desplegar en Google Cloud Run

La aplicación incluye `output: "standalone"` en `next.config.ts`, un `Dockerfile` multi-etapa escuchando en `0.0.0.0:8080`, y `.dockerignore` / `.gcloudignore` configurados.

### Despliegue directo desde el código fuente

```bash
gcloud run deploy correspondencia-santa \
  --source . \
  --region us-central1 \
  --platform managed \
  --allow-unauthenticated \
  --port 8080
```

### Alternativa construyendo la imagen con Docker

```bash
docker build -t gcr.io/TU_PROYECTO_ID/correspondencia-santa .
docker push gcr.io/TU_PROYECTO_ID/correspondencia-santa

gcloud run deploy correspondencia-santa \
  --image gcr.io/TU_PROYECTO_ID/correspondencia-santa \
  --region us-central1 \
  --platform managed \
  --allow-unauthenticated \
  --port 8080
```

---

## 7. Decisiones tomadas

- **Respuestas prediseñadas sin IA por ahora**: La función `generarRespuesta({ nombre, ciudad, carta })` en `src/lib/santa.ts` selecciona entre varias plantillas festivas en español que personalizan nombre, ciudad, agradecimiento y menciones a los elfos, Rodolfo o el trineo. Se mantuvo desacoplada del Route Handler para poder reemplazarla en el futuro sin cambiar la API ni la UI.
- **Almacenamiento en memoria del servidor**: Las cartas recientes se guardan en memoria (`globalThis.__santaStore`) con un máximo de 30 entradas. Esto evita dependencias de base de datos en la primera versión, aunque los datos se reinician si el servidor o contenedor de Cloud Run se reinicia o escala.
- **Tipografías del sistema y nieve en CSS puro**: Se utilizaron pilas tipográficas del sistema (incluyendo fuente manuscrita CSS) en lugar de `next/font/google` para que `next build` funcione de forma 100 % offline dentro de contenedores o entornos sin salida a Google Fonts, y se animó la nieve solo con CSS para proteger el rendimiento en dispositivos móviles.

---

## 8. Pendientes

- **Conectar un modelo de IA para que Santa responda**: Reemplazar el cuerpo de `generarRespuesta` en `src/lib/santa.ts` por una llamada asíncrona a un LLM (por ejemplo, Gemini API) que responda de forma contextual al contenido específico de cada carta, manteniendo moderación y límites de longitud.
- **Guardar las cartas de forma permanente**: Reemplazar el almacén en memoria por una base de datos persistente (como Cloud Firestore, Cloud SQL o Supabase) para conservar el historial de cartas entre reinicios y múltiples instancias de Cloud Run.
- **Pruebas automatizadas**: Añadir pruebas unitarias para `generarRespuesta` y pruebas de integración para `GET` / `POST /api/carta`.
