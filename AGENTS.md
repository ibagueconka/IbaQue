# AGENTS.md — IbaQué?

Sitio de IbaQué? (`https://ibaque.org`). **Todo el sitio se desarrolla en Astro 7**
(salida estática, sin frameworks de UI).

## Arquitectura

- Cada ruta nueva es un archivo en `src/pages/` que envuelve su contenido con
  `src/layouts/BaseLayout.astro`.
- La UI reutilizable va en `src/components/`; los estilos globales y la paleta en
  `src/styles/global.css`. No volver a meter un documento HTML completo
  (`<!DOCTYPE html>`, `<head>`, `<body>`) dentro de una página: eso lo pone el layout.
- Los `<script>` van dentro de su componente `.astro` (Astro los empaqueta como módulo).
- Los assets que no se procesan viven en `public/`.

## Comandos

```bash
cmd /c npm run dev       # desarrollo
cmd /c npm run build     # build estático (gate antes de commitear)
cmd /c npm run preview   # servir dist/
```

> En Windows `npm.ps1` está bloqueado por la execution policy: usar siempre `cmd /c npm …`.

## Marca y voz

- La marca se escribe siempre **IbaQué?** (Q mayúscula); «¿Iba qué?» solo como pregunta.
- Sección **Crónicas Provinciales** (nunca «provincianas»).
- Voz discreta y corta: escuchar, caminar, preguntar, tocar.
  Evitar: descubre, vive, experimenta, el mejor, mágico, auténtico.
- Documentos de referencia: `concepto.md`, `nota-conceptual.md`, `manifiesto.md`.

## Git y deploy

- Rama única `main`; commits atómicos y convencionales (`feat:`, `fix:`, `style:`,
  `perf:`, `chore:`), en español y sin acentos en el asunto.
- Push a `main` despliega a GitHub Pages con `public/CNAME` → `ibaque.org`.
- No commitear `dist/` ni `.astro/` (están en `.gitignore`).
