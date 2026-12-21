# HANDS-OFF.md

Límites del proyecto: qué **no** debe modificarse sin permiso explícito del autor.

## No se toca

- **Licencia y autoría:** cabeceras, copyright (© 2026 Sergi Garcia Barea), enlace a
  <https://mejoratudocencia.es> y la referencia a AGPL-3.0-or-later en `README.md`, `AGENTS.md`
  y este archivo. No se relicencia, no se quitan avisos, no se añaden autores.
- **Identidad de marca:** el nombre **dbQuest**, su icono (`public/icon.svg`) y la paleta
  (esmeralda `#10b981`, cian `#38bdf8`, ámbar `#f59e0b`, rojo `#ef4444`, fondo `#0b1120`).
- **Contrato de datos:** las interfaces de `src/types/dbquest.ts` y las claves de
  `localStorage` (`dbquest.progress.v2`, `dbquest.sandbox.v1`). Cambiarlas rompe el progreso
  guardado de quien ya usa la app; si es imprescindible, hay que migrar con versión nueva.
  `dbquest.progress.v1` es legacy: solo se lee para migrar y **no se borra**.
  El contrato de proyectos (`ProjectId`, `ProjectMeta`, `ProgressState.projects`) y el campo
  `project: ProjectId` de cada reto son parte de ese contrato: no se eliminan ni se renombran
  sin una migración nueva.
- **Despliegue:** `base: './'` en `vite.config.ts` y `.github/workflows/deploy.yml`
  (son los que hacen que Pages funcione en cualquier subruta).
- **Contenido pedagógico ya escrito:** los retos de `src/data/` pueden ampliarse, pero no se
  vacían ni se convierten en relleno ("Ejercicio 1", "Entidad 1"). El tono en español con
  tuteo tampoco se cambia.

## Qué sí se puede

- Añadir retos, chuletas y frases nuevas manteniendo ids únicos, `project` correcto y tipado.
- Mejorar UX, accesibilidad y rendimiento sin romper el mobile-first ni los 44 px.
- Corregir bugs, actualizar dependencias y refactors internos que superen `npm run build`.

## Requisitos de cualquier PR o cambio

1. `npm run build` en verde (0 errores de TypeScript y Vite).
2. Interfaz en español, sin `// TODO` ni placeholders.
3. Nada de backend, cuentas ni envío de datos a servidores: sigue siendo 100 % client-side.
