import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { ProgressState, ProjectId, ProjectProgress } from '../types/dbquest';
import { challengeIndex, idsOf, projectChallengeCount } from '../data/projects';

/** Clave actual del progreso (v2, por proyecto). */
const STORAGE_KEY = 'dbquest.progress.v2';
/** Clave antigua (v1, global). Solo se usa para migrar y como respaldo. */
const LEGACY_STORAGE_KEY = 'dbquest.progress.v1';

export const POINTS_PER_WIN = 10;

const PROJECT_IDS: ProjectId[] = ['rrhh', 'salud', 'ecommerce', 'educacion'];

function emptyProjects(): Record<ProjectId, ProjectProgress> {
  return {
    rrhh: { completedIds: [], mistakeIds: [] },
    salud: { completedIds: [], mistakeIds: [] },
    ecommerce: { completedIds: [], mistakeIds: [] },
    educacion: { completedIds: [], mistakeIds: [] },
  };
}

const initialState: ProgressState = {
  points: 0,
  streakDays: 0,
  lastActiveDate: '',
  projects: emptyProjects(),
  darkMode: true,
};

/**
 * Ids antiguos que cambiaron de nivel: el caso completo pasó del nivel 6 al 7.
 * Se traducen al cargar para no perder el progreso ya guardado.
 */
const LEGACY_ID_MAP: Record<string, string> = {
  l6case01: 'l7case01',
  l6case02: 'l7case02',
  l6case03: 'l7case03',
  l6case04: 'l7case04',
};

/** Traduce un id antiguo a su id actual (si no hay cambio, lo deja igual). */
function currentId(id: string): string {
  return LEGACY_ID_MAP[id] ?? id;
}

function today(): string {
  return new Date().toISOString().slice(0, 10);
}

function daysBetween(a: string, b: string): number {
  const da = new Date(a + 'T00:00:00');
  const db = new Date(b + 'T00:00:00');
  return Math.round((db.getTime() - da.getTime()) / 86400000);
}

/**
 * Distribuye los ids de un progreso global v1 entre los proyectos
 * usando el índice global de retos. Los ids desconocidos se descartan.
 */
function distribute(ids: string[]): Record<ProjectId, ProjectProgress> {
  const projects = emptyProjects();
  for (const rawId of ids) {
    const id = currentId(rawId);
    const entry = challengeIndex[id];
    if (!entry) continue;
    if (!projects[entry.project].completedIds.includes(id)) {
      projects[entry.project].completedIds.push(id);
    }
  }
  return projects;
}

function distributeMistakes(
  projects: Record<ProjectId, ProjectProgress>,
  ids: string[],
): Record<ProjectId, ProjectProgress> {
  for (const rawId of ids) {
    const id = currentId(rawId);
    const entry = challengeIndex[id];
    if (!entry) continue;
    if (!projects[entry.project].mistakeIds.includes(id)) {
      projects[entry.project].mistakeIds.push(id);
    }
  }
  return projects;
}

/** Normaliza un estado v2 guardado, por si faltan claves o proyectos. */
function normalizeProjects(raw: unknown): Record<ProjectId, ProjectProgress> {
  const projects = emptyProjects();
  if (!raw || typeof raw !== 'object') return projects;
  for (const pid of PROJECT_IDS) {
    const value = (raw as Record<string, unknown>)[pid];
    if (!value || typeof value !== 'object') continue;
    const v = value as Partial<ProjectProgress>;
    projects[pid] = {
      completedIds: Array.isArray(v.completedIds)
        ? v.completedIds.map((id) => currentId(String(id)))
        : [],
      mistakeIds: Array.isArray(v.mistakeIds)
        ? v.mistakeIds.map((id) => currentId(String(id)))
        : [],
    };
  }
  return projects;
}

function loadState(): ProgressState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<ProgressState>;
      return {
        ...initialState,
        ...parsed,
        projects: normalizeProjects(parsed.projects),
        lastActiveDate: parsed.lastActiveDate ?? today(),
      };
    }
  } catch {
    // Datos corruptos en v2: probamos con el respaldo v1.
  }

  // Migración automática desde v1. La clave v1 NO se borra.
  try {
    const legacyRaw = localStorage.getItem(LEGACY_STORAGE_KEY);
    if (legacyRaw) {
      const legacy = JSON.parse(legacyRaw) as {
        points?: number;
        streakDays?: number;
        lastActiveDate?: string;
        completedIds?: string[];
        mistakeIds?: string[];
        darkMode?: boolean;
      };
      const projects = distribute(Array.isArray(legacy.completedIds) ? legacy.completedIds : []);
      distributeMistakes(
        projects,
        Array.isArray(legacy.mistakeIds) ? legacy.mistakeIds : [],
      );
      return {
        points: legacy.points ?? 0,
        streakDays: legacy.streakDays ?? 0,
        lastActiveDate: legacy.lastActiveDate ?? today(),
        projects,
        darkMode: legacy.darkMode ?? true,
      };
    }
  } catch {
    // Si v1 tampoco se puede leer, empezamos de cero.
  }

  return { ...initialState, lastActiveDate: today() };
}

interface ProgressContextValue {
  state: ProgressState;
  /** % completado de un proyecto (0-100). */
  projectPercent: (projectId: ProjectId) => number;
  /** % completado de un nivel dentro de un proyecto (0-100). */
  levelPercent: (projectId: ProjectId, levelId: number) => number;
  /** Registrar un intento: true = acierto. Devuelve true si suma puntos nuevos. */
  resolveChallenge: (id: string, correct: boolean) => boolean;
  /** ¿El reto está completado en su proyecto? */
  isCompleted: (id: string) => boolean;
  /** Eliminar un fallo de la lista (al repasarlo bien). */
  clearMistake: (id: string) => void;
  /** Fallos pendientes de todos los proyectos, con su ubicación. */
  allMistakes: { id: string; projectId: ProjectId; levelId: number }[];
  /** Recordar el último proyecto abierto. */
  setLastProject: (projectId: ProjectId) => void;
  resetProgress: () => void;
  toggleTheme: () => void;
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<ProgressState>(() => loadState());

  // Racha de días al arrancar.
  useEffect(() => {
    const t = today();
    setState((prev) => {
      if (prev.lastActiveDate === t) return prev;
      const diff = prev.lastActiveDate ? daysBetween(prev.lastActiveDate, t) : 0;
      const streak = diff === 1 ? prev.streakDays + 1 : diff === 0 ? prev.streakDays : 1;
      return { ...prev, streakDays: Math.max(1, streak), lastActiveDate: t };
    });
  }, []);

  // Persistir en v2.
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // localStorage lleno o bloqueado: seguimos en memoria.
    }
  }, [state]);

  // Tema: clase dark en <html> + meta theme-color.
  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', state.darkMode);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', state.darkMode ? '#0f172a' : '#f8fafc');
  }, [state.darkMode]);

  const levelPercent = useCallback(
    (projectId: ProjectId, levelId: number) => {
      const ids = idsOf(projectId, levelId);
      if (ids.length === 0) return 0;
      const done = ids.filter((id) =>
        state.projects[projectId].completedIds.includes(id),
      ).length;
      return Math.round((done / ids.length) * 100);
    },
    [state.projects],
  );

  const projectPercent = useCallback(
    (projectId: ProjectId) => {
      const total = projectChallengeCount(projectId);
      if (total === 0) return 0;
      const done = state.projects[projectId].completedIds.length;
      return Math.round((done / total) * 100);
    },
    [state.projects],
  );

  const resolveChallenge = useCallback((id: string, correct: boolean): boolean => {
    const entry = challengeIndex[id];
    if (!entry) return false;
    const projectId = entry.project;

    const alreadyDone = state.projects[projectId].completedIds.includes(id);
    if (correct && alreadyDone) {
      setState((prev) => ({
        ...prev,
        projects: {
          ...prev.projects,
          [projectId]: {
            ...prev.projects[projectId],
            mistakeIds: prev.projects[projectId].mistakeIds.filter((m) => m !== id),
          },
        },
      }));
      return false;
    }

    setState((prev) => {
      const current = prev.projects[projectId];
      if (correct) {
        return {
          ...prev,
          points: prev.points + POINTS_PER_WIN,
          projects: {
            ...prev.projects,
            [projectId]: {
              completedIds: current.completedIds.includes(id)
                ? current.completedIds
                : [...current.completedIds, id],
              mistakeIds: current.mistakeIds.filter((m) => m !== id),
            },
          },
        };
      }
      return {
        ...prev,
        projects: {
          ...prev.projects,
          [projectId]: {
            ...current,
            mistakeIds: current.mistakeIds.includes(id)
              ? current.mistakeIds
              : [...current.mistakeIds, id],
          },
        },
      };
    });

    return correct && !alreadyDone;
  }, [state.projects]);

  const clearMistake = useCallback((id: string) => {
    const entry = challengeIndex[id];
    if (!entry) return;
    const projectId = entry.project;
    setState((prev) => ({
      ...prev,
      projects: {
        ...prev.projects,
        [projectId]: {
          ...prev.projects[projectId],
          mistakeIds: prev.projects[projectId].mistakeIds.filter((m) => m !== id),
        },
      },
    }));
  }, []);

  const allMistakes = useMemo(() => {
    const result: { id: string; projectId: ProjectId; levelId: number }[] = [];
    for (const pid of PROJECT_IDS) {
      for (const id of state.projects[pid].mistakeIds) {
        const entry = challengeIndex[id];
        if (!entry) continue;
        result.push({ id, projectId: pid, levelId: entry.levelId });
      }
    }
    return result;
  }, [state.projects]);

  const setLastProject = useCallback((projectId: ProjectId) => {
    setState((prev) =>
      prev.lastProjectId === projectId ? prev : { ...prev, lastProjectId: projectId },
    );
  }, []);

  const resetProgress = useCallback(() => {
    setState({
      ...initialState,
      projects: emptyProjects(),
      lastActiveDate: today(),
      darkMode: state.darkMode,
    });
  }, [state.darkMode]);

  const toggleTheme = useCallback(() => {
    setState((prev) => ({ ...prev, darkMode: !prev.darkMode }));
  }, []);

  const isCompleted = useCallback(
    (id: string) => {
      const entry = challengeIndex[id];
      if (!entry) return false;
      return state.projects[entry.project].completedIds.includes(id);
    },
    [state.projects],
  );

  const value: ProgressContextValue = {
    state,
    projectPercent,
    levelPercent,
    resolveChallenge,
    isCompleted,
    clearMistake,
    allMistakes,
    setLastProject,
    resetProgress,
    toggleTheme,
  };

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export function useProgress(): ProgressContextValue {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error('useProgress debe usarse dentro de ProgressProvider');
  return ctx;
}
