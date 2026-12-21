# AGENTS.md

Guía para agentes de código y colaboradores que trabajen en este repositorio.

## Proyecto

**dbQuest** es un juego web para aprender **diseño de bases de datos** desde el móvil:
6 niveles de retos por decisiones, constructor táctil de tablas, repaso de fallos y chuletas.
100% client-side (PWA), sin backend y sin cuentas: todo el progreso vive en `localStorage`.

- **Autor:** Sergi Garcia Barea · [mejoratudocencia.es](https://mejoratudocencia.es)
- **Código:** repositorio actual (GitHub Pages con `base: './'`)
- **Hermano mayor:** [SQLab](https://github.com/sergarb1/sqlab) (86 retos de SQL con SQLite en WASM)

## Licencia (no se toca)

GNU Affero General Public License v3.0 o posterior (**AGPL-3.0-or-later**), © 2026 Sergi Garcia Barea.

- Conserva el copyright y el enlace a <https://mejoratudocencia.es> en el README, este archivo y el pie de la web.
- Sergi Garcia Barea es el único autor y contribuidor. No añadas otros contribuidores, coautores ni avisos de herramientas.
- No relicenses el proyecto ni quites la licencia.

## Cómo trabajar

```bash
npm install
npm run dev      # desarrollo
npm run build    # OBLIGATORIO al terminar: debe compilar sin errores TS/Vite
npm run preview  # sirve dist/
```

Reglas de la casa:

1. **Todo en español**: interfaz, comentarios de datos, pistas, errores, README y manifest. Tuteo, tono cercano.
2. **Cero `// TODO`, cero placeholders**: todos los ficheros 100% implementados y todos los retos reales y didácticos.
3. **Mobile-first**: contenedor `max-w-md`, zonas táctiles ≥ 44 px (clase `tap`), sin drag & drop: todo por toques.
4. **Contenido en `src/data/`**: los retos son datos tipados; al añadir uno, usa un `id` único global (`l1e01`, `l2pk01`, `l3c01`, `l4fk01`, `l5n01`, `l6case01`…) porque `completedIds`/`mistakeIds` los referencian.
5. **Feedback con humor pero explicando**: el chiste va en el titular (`src/data/jokes.ts`); la explicación técnica siempre es seria y completa.
6. **Estética**: dark mode por defecto; tokens de color en `src/index.css` (`--color-acierto`, `--color-info`, `--color-alerta`, `--color-error`…).
7. **Build limpio**: `npm run build` antes de dar por terminado un cambio (`tsc -b` con `strict` y `noUnusedLocals`).
8. **Ver en el navegador** a 390 px y 1280 px antes de publicar (tema claro/oscuro, fallos→reintento, badge de Fallos, Sandbox SQL).

## Cómo funciona el progreso

- Clave: `dbquest.progress.v1` en `localStorage` (ver `src/hooks/useProgress.tsx`).
- +10 ⭐ la primera vez que se supera un reto; fallar añade el id a `mistakeIds`; acertar después lo elimina.
- Nivel N desbloqueado al 100 % del nivel N−1 (o con "Modo profesor").
- Sandbox con su propia clave: `dbquest.sandbox.v1`.

## Límites

Lee [HANDS-OFF.md](HANDS-OFF.md) antes de tocar nada.
