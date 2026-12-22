# AGENTS.md

Guía para agentes de código y colaboradores que trabajen en este repositorio.

## Proyecto

**dbQuest** es un juego web para aprender **diseño de bases de datos** desde el móvil:
7 niveles de retos por decisiones, constructor táctil de tablas, repaso de fallos y chuletas.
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
4. **Contenido en `src/data/`**: los retos son datos tipados; cada reto lleva un `id` único global (`l1e01`, `l2pk01`, `l3c01`, `l4fk01`, `l5n01`, `l7case01`…) porque `completedIds`/`mistakeIds` los referencian.
5. **Feedback con humor pero explicando**: el chiste va en el titular (`src/data/jokes.ts`); la explicación técnica siempre es seria y completa.
6. **Estética**: dark mode por defecto; tokens de color en `src/index.css` (`--color-acierto`, `--color-info`, `--color-alerta`, `--color-error`…).
7. **Build limpio**: `npm run build` antes de dar por terminado un cambio (`tsc -b` con `strict` y `noUnusedLocals`).
8. **Ver en el navegador** a 390 px y 1280 px antes de publicar (tema claro/oscuro, fallos→reintento, badge de Fallos, Sandbox SQL, botón de instalar).

## Tres proyectos temáticos

La app tiene **4 proyectos** (`ProjectId = 'rrhh' | 'salud' | 'ecommerce' | 'educacion'`) y cada uno
repite los **mismos 7 niveles pedagógicos** con contenido de su dominio.

| Nivel | RR. HH. | Salud | E-commerce & Streaming | Educación |
|---|---|---|---|---|
| 1 Entidades | 6 | 6 | 6 | 6 |
| 2 PK | 5 | 5 | 5 | 5 |
| 3 Cardinalidad | 6 | 6 | 6 | 6 |
| 4 FK | 5 | 5 | 5 | 5 |
| 5 Normalización | 5 | 5 | 5 | 5 |
| 6 Decide las tablas | 3 | 3 | 3 | 3 |
| 7 Caso completo | 2 | 2 | 2 | 2 |
| **Total** | **32** | **32** | **32** | **32** |

- **128 retos** en total, todos con `project: ProjectId` en su objeto de datos.
- Ids globales y estables: `l1e01`…`l1e24`, `l2pk01`…`l2pk20`, `l3c01`…`l3c24`,
  `l4fk01`…`l4fk20`, `l5n01`…`l5n20`, `l6t01`…`l6t12`, `l7case01`…`l7case08`.
- Los casos completos eran el nivel 6 y ahora son el 7: `useProgress` traduce los ids
  antiguos `l6caseXX` al cargar, así no se pierde el progreso ya guardado.
- Al añadir un reto, usa el siguiente id libre del nivel y ponle su `project`.

## Cómo funciona el progreso

- Clave actual: `dbquest.progress.v2` (ver `src/hooks/useProgress.tsx`).
  - `projects: Record<ProjectId, { completedIds, mistakeIds }>` + `points`, `streakDays`,
    `lastActiveDate`, `lastProjectId?`, `darkMode`.
- **Migración automática**: si solo existe `dbquest.progress.v1` (progreso global antiguo),
  se reparte entre proyectos usando el índice de `challengeIndex`. La clave v1 **no se borra**.
- +10 ⭐ la primera vez que se supera un reto (en cualquier proyecto); fallar añade el id a los
  fallos del proyecto; acertar después lo elimina.
- **No hay candados**: los 7 niveles de un proyecto están siempre abiertos. Se conservan
  porcentajes, "¡Completado!", racha y estrellas. No existe "Modo profesor".
- Sandbox con su propia clave: `dbquest.sandbox.v1`.

## Mapa de ficheros

- `src/types/dbquest.ts` — contrato de datos (`ProjectId`, `ProjectMeta`, `ProgressState` v2,
  interfaces de los 7 tipos de reto, sandbox).
- `src/data/projects.ts` — `PROJECTS`, `LEVEL_DEFS`, índice `challengeIndex` y selectores
  (`challengesOf`, `idsOf`, `projectOfChallenge`, `levelOfChallenge`, `levelChallengeCount`,
  `projectChallengeCount`).
- `src/data/level1_entities.ts` … `level7_cases.ts` — retos tipados con su `project`.
  `cheatsheets.ts` y `jokes.ts` completan el contenido.
- `src/hooks/useProgress.tsx` — contexto de progreso v2, migración desde v1 y tema.
- `src/hooks/usePwaInstall.ts` — `beforeinstallprompt`, `appinstalled`, modo standalone e
  instrucciones para iOS Safari.
- `src/components/levels/ProjectsView.tsx` — lista de los cuatro proyectos con su %.
- `src/components/levels/RoadmapView.tsx` — mapa de los 7 niveles de un proyecto (sin candados).
- `src/components/levels/Level1Player.tsx` … `Level7Player.tsx` — players; reciben
  `PlayerProps { projectId, onlyId?, onExit, onOpenCheatsheet }` y filtran sus datos por proyecto.
- `src/views/MistakesView.tsx` — fallos de todos los proyectos; abre el reto en su proyecto y nivel.
- `src/App.tsx` — pestañas `mapa | crear | fallos | chuleta`, proyectos → roadmap → player.
- `src/components/TopHeader.tsx` — racha, ⭐, instalar PWA, tema y ajustes (reiniciar).
- `src/components/BottomNav.tsx` — pestañas; la primera se llama "Proyectos".
- `vite.config.ts` — `base: './'`, manifest PWA (`theme_color` `#0f172a`), iconos.
- `.github/workflows/deploy.yml` — build + GitHub Pages.

## Checklist de verificación

1. `npm run build` en verde.
2. Lista de proyectos → roadmap → jugar, fallar y acertar (modal de fallo → reintentar).
3. Niveles siempre abiertos; % y "¡Completado!" correctos por proyecto.
4. Fallos con reintento cruzado entre proyectos.
5. Migración v1→v2: fijar `dbquest.progress.v1` en DevTools y comprobar que el progreso aparece.
6. Botón de instalar PWA (en localhost o HTTPS) y tema claro/oscuro.
7. Persistencia tras recargar.

## Límites

Lee [HANDS-OFF.md](HANDS-OFF.md) antes de tocar nada.
