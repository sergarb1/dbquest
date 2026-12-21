# dbQuest 🗄️

**Juego interactivo paso a paso para aprender diseño de bases de datos desde el móvil.**
PWA 100% client-side (sin servidor), lista para desplegar en GitHub Pages.

**Inspirada en [SQLab](https://github.com/sergarb1/sqlab)** · Autor: Sergi García Barea · [mejoratudocencia.es](https://mejoratudocencia.es)

## Qué es

dbQuest te enseña a **diseñar bases de datos** (no a escribir `SELECT`, eso ya lo hace SQLab) convertiendo cada concepto en un reto de decisiones con toques grandes, pensado para el móvil:

| Nivel | Retos | Qué aprendes |
| --- | --- | --- |
| 1 · Entidad, atributo o ruido | 10 | Clasificar cada parte de un enunciado |
| 2 · Elige la Clave Primaria | 8 | Elegir la PK correcta con datos reales |
| 3 · Cardinalidades 1:1, 1:N, N:M | 10 | Dos preguntas Sí/No y el diagrama se dibuja solo |
| 4 · Claves ajenas y puentes | 8 | Dónde vive la FK y cuándo romper un N:M |
| 5 · Caza el desastre (1FN–3FN) | 8 | Tocar la columna rota y nombrar la forma normal |
| 6 · Caso completo + DDL | 3 | Del diagrama al `CREATE TABLE` copiable |

Incluye escenarios reales de **RR. HH.**, clínica veterinaria, streaming, e-commerce y más.

## Características

- **Mobile-first real**: contenedor tipo app (`max-w-md`), botones de 44 px, cero drag & drop.
- **Feedback con humor y explicación seria**: aciertos y fallos con guasa, pero siempre con el porqué técnico (y mini-tablas marcando el error en rojo).
- **Racha 🔥 y puntos ⭐** con persistencia en `localStorage`.
- **Modo profesor**: desbloquea todos los niveles desde ⚙ ajustes.
- **Pestañas**: Mapa · Crear BD (constructor táctil de tablas con diagrama y SQL copiable) · Fallos (repaso) · Chuleta.
- **Tema oscuro por defecto** con toggle a claro.
- **PWA instalable** y usable sin conexión tras la primera visita.

## Cómo ejecutarlo en local

```bash
npm install
npm run dev      # desarrollo en http://localhost:5173
npm run build    # compila a dist/ (TypeScript + Vite, sin errores)
npm run preview  # sirve dist/ localmente
```

## Cómo añadir retos

Todo el contenido vive en `src/data/`:

- `level1_entities.ts` → `EntityChallenge[]` (tokens con `role` y `explanation`)
- `level2_pk.ts` → `PkChallenge[]` (tabla + opciones con `isCorrect` y `explanation`)
- `level3_cardinality.ts` → `CardinalityChallenge[]` (dos preguntas Sí/No + `result`)
- `level4_fk.ts` → `FkChallenge[]` (opciones con `wrongExplanation` y `badTablePreview`)
- `level5_normalization.ts` → `NormalizationChallenge[]` (`problemColIndex`, `brokenNF`, `fixedTables`)
- `level6_cases.ts` → `FullCase[]` (`steps` guiados + `ddl`)
- `cheatsheets.ts` → chuletas de cada nivel
- `jokes.ts` → frases de acierto/fallo (se eligen de forma determinista por id)

Ejemplo mínimo de reto nuevo en el nivel 1:

```ts
{
  id: 'l1e11',                     // id único en TODA la app
  scenario: 'Peluquería canina',
  sentence: 'El perro Rocky espera su cita con la peluquera Inés.',
  tokens: [
    { text: 'El perro Rocky', role: 'entidad', explanation: '...' },
    { text: 'espera', role: 'ruido', explanation: '...' },
    // ...
  ],
},
```

Al cambiar ficheros de la PWA no hay service worker versionado a mano: `vite-plugin-pwa` genera la caché automáticamente.

## Cómo activar GitHub Pages

1. Crea el repositorio en GitHub y sube el código (`git init`, `git add .`, `git commit`, `git remote add origin ...`, `git push -u origin main`).
2. En el repo: **Settings → Pages → Source → GitHub Actions**.
3. En cada push a `main`, la action `.github/workflows/deploy.yml` compila (`npm run build`) y publica `dist/` automáticamente.

`vite.config.ts` usa `base: './'`, así que funciona en cualquier subruta (`usuario.github.io/repo/`) sin tocar nada.

## Estructura

```text
public/icon.svg                 icono de la PWA
src/types/dbquest.ts            interfaces TypeScript
src/data/                       retos, chuletas y jokes
src/hooks/useProgress.tsx       estado global + localStorage
src/components/                 cabecera, nav, diagrama ER, banners...
src/components/levels/          RoadmapView y players 1-6
src/views/                      Sandbox, Fallos, Chuleta
src/App.tsx                     shell de pestañas
.github/workflows/deploy.yml    despliegue automático
```

## Licencia

© 2026 Sergi García Barea · [mejoratudocencia.es](https://mejoratudocencia.es). Publicado bajo licencia AGPL-3.0-or-later (mismo criterio que [SQLab](https://github.com/sergarb1/sqlab)).
