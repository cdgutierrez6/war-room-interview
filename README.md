# OP-11 // Readiness Console — War Room de entrevista (AI Agent Engineer)

Consola interactiva de preparación para entrevistas de **Senior AI Agent Engineer** (+ rol builder tipo REMMOTO). Página única, autocontenida, sin dependencias externas.

**Contenido:** 12 dominios técnicos · 169 preguntas de entrevista con respuesta en primera persona + repregunta de presión · roadmap por tiempo (48h / 1 semana / 3-4 semanas) · gap analysis · estrategia de inglés · portafolio STAR.

**Features:** router de vistas, flashcards con reveal, modo **Drill** (flip 3D + teclado), **command palette (Ctrl-K)**, práctica de inglés con síntesis de voz, medidor de *readiness* (canvas) y *agent-loop state-graph* animado, temas claro/oscuro, responsive, accesible.

**Diseño:** dirección "OP-11 // Readiness Console" — instrumento de operador + editorial grabado. Base petróleo tintada, acento fósforo único, tipografía **Fraunces** (embebida) + mono + IBM Plex Sans, grid de hairlines con crop-ticks, íconos de línea propios. Estética 2026 anti-flat (elevación en capas, grano, canvas).

## Estructura

- `index.html` — sitio desplegable (documento completo, standalone).
- `war-room.html` — versión content-only (para Claude Artifacts).
- `GUIA-ENTREVISTA-AI-AGENT-ENGINEER.md` — la guía maestra en Markdown (fuente del contenido).
- `src/` — pipeline de build:
  - `shell.html` — plantilla (HTML/CSS/JS) con placeholders `/*__FONTS__*/` y `/*__DATA__*/`.
  - `parse.js` — estructura el contenido en `data.json` (usa `marked`).
  - `build.js` — inyecta fuente + datos → `index.html` / `war-room.html`.
  - `extra-local-llm.md` — dominio #12 (LLMs locales en producción).
  - `fonts-css.txt` — `@font-face` de Fraunces (base64).

## Build

```bash
cd src && npm i marked @fontsource/fraunces && node parse.js && node build.js
```

## Deploy

Sitio estático — Vercel sirve `index.html` en la raíz. `vercel --prod`.

---

## Support & License / Apoyo y Licencia

Recurso gratuito y autocontenido (169 preguntas reales + flashcards + Ctrl-K). Si te ayudó a preparar tu entrevista:

- **GitHub Sponsors:** [Sponsor `@cdgutierrez6`](https://github.com/sponsors/cdgutierrez6)
- **License:** MIT — see [LICENSE](LICENSE).

---
Generado con Claude Code · investigación multi-agente (21 agentes).
