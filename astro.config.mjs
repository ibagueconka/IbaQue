import { defineConfig } from 'astro/config';

// Despliegue en GitHub Pages bajo el dominio propio ibaque.org
// (el CNAME de public/ fija el dominio; la raíz del sitio es la raíz del dominio).
export default defineConfig({
  site: 'https://ibaque.org',
});
