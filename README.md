# Sitio personal de Bruno

Portfolio en Astro, publicado con GitHub Pages en https://probablybruno.github.io. Vistas Dev / Reclutador / Empresa para la portada y el contacto. Español en `/`, inglés en `/en/`.

## Desarrollo

Requiere Node.js 22.23.4 o superior y pnpm 12.14.0.

```sh
pnpm install --frozen-lockfile
pnpm run dev
pnpm run build && pnpm test
```

## Publicación

Cada push a `main` compila y publica el sitio con `.github/workflows/deploy.yml`. En la configuración del repo, **Pages → Source** debe ser **GitHub Actions**.

## Contenido

- `src/data/site.ts`: textos en español e inglés, contacto y enlaces del perfil.
- `src/components/Home.astro`: portada y proyecto destacado.
- `src/components/Ahorrapp.astro` y `src/components/EmailExtension.astro`: páginas de proyectos.
- `src/styles/global.css`: estilos.
