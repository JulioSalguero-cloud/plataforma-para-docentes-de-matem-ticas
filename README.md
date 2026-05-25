# Plataforma para docentes de matemáticas

Proyecto full-stack con front-end en Vite + React y un servidor Express en TypeScript.

Rápido inicio (desarrollo):

```bash
npm install
npm run dev
```

Construir para producción:

```bash
npm run build
npm start
```

Variables de entorno:
- Copia `.env.example` a `.env` y añade `GEMINI_API_KEY` si dispones de la clave.

Instrucciones para subir a GitHub:

1. Inicializa el repo si no existe:

```bash
git init
git add .
git commit -m "Initial commit"
```

2. Crea un repo en GitHub y sigue las instrucciones para `git remote add` y `git push`.

Notas:
- El proyecto incluye un modo de simulación cuando `GEMINI_API_KEY` no está definida.
- Añade `.env` en tu entorno local; nunca subir `.env` a GitHub.
<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/4d9b583e-d0c7-40ea-be8d-13a6f43a303a

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`
