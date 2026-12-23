# IbaQué?

Sitio de **IbaQué?** — Ibagué, Tolima — en <https://ibaque.org>.

## Stack

**Todo el sitio se desarrolla en Astro 7** (salida estática, sin frameworks de UI).
No se escribe HTML/JS suelto fuera de Astro ni se añaden frameworks sin decisión expresa.

- `src/pages/` — rutas del sitio. Cada página nueva vive aquí y usa el layout base.
- `src/layouts/BaseLayout.astro` — documento base (`<html>`, `<head>`, meta, estilos globales, `<slot />`).
- `src/components/` — componentes reutilizables:
  - `Cortina.astro` — video de entrada con sonido, controles (Entrar, Repetir, Saltar) y su script.
  - `Portada.astro` — la página que queda debajo de la cortina.
- `src/styles/global.css` — estilos globales y paleta (`--tinta`, `--papel`, `--laton`, `--suave`).
- `public/` — assets sin procesar: `img/IbaQue.svg`, `video/ibaQue.mp4`, `CNAME`.
- `concepto.md`, `manifiesto.md`, `nota-conceptual.md` — documentos de concepto y voz.

## Comandos

En Windows `npm.ps1` está bloqueado por la execution policy: usar `cmd /c npm …`.

```bash
cmd /c npm run dev       # servidor de desarrollo
cmd /c npm run build     # build estático a dist/
cmd /c npm run preview   # sirve dist/
```

## Reglas de marca y voz

- La marca se escribe siempre **IbaQué?** (Q mayúscula). «¿Iba qué?» solo como pregunta intercalada.
- Sección **Crónicas Provinciales** (nunca «provincianas»).
- Voz discreta y corta. Verbos: escuchar, caminar, preguntar, tocar.
  Evitar: descubre, vive, experimenta, el mejor, mágico, auténtico.
- Fondo blanco como el logo; la "?" final nunca cierra del todo.
- El concepto manda: ver `concepto.md` y `manifiesto.md`.

## Deploy

Push a `main` dispara `.github/workflows/deploy.yml` → GitHub Pages.
El dominio propio `ibaque.org` se fija con `public/CNAME`.
