import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { ProgressState } from '../types/dbquest';
import { level1Challenges } from '../data/level1_entities';
import { level2Challenges } from '../data/level2_pk';
import { level3Challenges } from '../data/level3_cardinality';
import { level4Challenges } from '../data/level4_fk';
import { level5Challenges } from '../data/level5_normalization';
import { level6Cases } from '../data/level6_cases';

const STORAGE_KEY = 'dbquest.progress.v1';

export const POINTS_PER_WIN = 10;

const initialState: ProgressState = {
  points: 0,
  streakDays: 0,
  lastActiveDate: '',
  completedIds: [],
  mistakeIds: [],
  unlockAll: false,
  darkMode: true,
};

/** IDs de todos los retos agrupados por nivel. */
export const levelChallengeIds: Record<number, string[]> = {
  1: level1Challenges.map((c) => c.id),
  2: level2Challenges.map((c) => c.id),
  3: level3Challenges.map((c) => c.id),
  4: level4Challenges.map((c) => c.id),
  5: level5Challenges.map((c) => c.id),
  6: level6Cases.map((c) => c.id),
};

/** Totales de retos por nivel. */
export const levelTotals: Record<number, number> = {
  1: level1Challenges.length,
  2: level2Challenges.length,
  3: level3Challenges.length,
  4: level4Challenges.length,
  5: level5Challenges.length,
  6: level6Cases.length,
};

function today(): string {
  return new Date().toISOString().slice(0, 10);
}

function daysBetween(a: string, b: string): number {
  const da = new Date(a + 'T00:00:00');
  const db = new Date(b + 'T00:00:00');
  return Math.round((db.getTime() - da.getTime()) / 86400000);
}

function loadState(): ProgressState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...initialState, lastActiveDate: today() };
    const parsed = JSON.parse(raw) as Partial<ProgressState>;
    return {
      ...initialState,
      ...parsed,
      completedIds: parsed.completedIds ?? [],
      mistakeIds: parsed.mistakeIds ?? [],
      lastActiveDate: parsed.lastActiveDate ?? today(),
    };
  } catch {
    return { ...initialState, lastActiveDate: today() };
  }
}

interface ProgressContextValue {
  state: ProgressState;
  /** % completado global (0-100). */
  globalPercent: number;
  /** % completado de un nivel (0-100). */
  levelPercent: (levelId: number) => number;
  /** ¿Está desbloqueado el nivel? */
  isLevelUnlocked: (levelId: number) => boolean;
  /** Registrar un intento: true = acierto. */
  resolveChallenge: (id: string, correct: boolean) => boolean;
  /** ¿El reto está completado? */
  isCompleted: (id: string) => boolean;
  /** Eliminar un fallo de la lista (al repasarlo bien). */
  clearMistake: (id: string) => void;
  toggleProfessor: () => void;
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

  // Persistir.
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
    (levelId: number) => {
      const ids = levelChallengeIds[levelId] ?? [];
      if (ids.length === 0) return 0;
      const done = ids.filter((id) => state.completedIds.includes(id)).length;
      return Math.round((done / ids.length) * 100);
    },
    [state.completedIds],
  );

  const globalPercent = useMemo(() => {
    const all = Object.values(levelChallengeIds).flat();
    if (all.length === 0) return 0;
    const done = all.filter((id) => state.completedIds.includes(id)).length;
    return Math.round((done / all.length) * 100);
  }, [state.completedIds]);

  const isLevelUnlocked = useCallback(
    (levelId: number) => {
      if (levelId <= 1 || state.unlockAll) return true;
      return levelPercent(levelId - 1) >= 100;
    },
    [state.unlockAll, levelPercent],
  );

  const resolveChallenge = useCallback((id: string, correct: boolean): boolean => {
    const alreadyDone = state.completedIds.includes(id);
    if (correct && alreadyDone) {
      setState((prev) => ({
        ...prev,
        mistakeIds: prev.mistakeIds.filter((m) => m !== id),
      }));
      return false;
    }
    setState((prev) => {
      if (correct) {
        return {
          ...prev,
          completedIds: prev.completedIds.includes(id)
            ? prev.completedIds
            : [...prev.completedIds, id],
          mistakeIds: prev.mistakeIds.filter((m) => m !== id),
          points: prev.points + POINTS_PER_WIN,
        };
      }
      return {
        ...prev,
        mistakeIds: prev.mistakeIds.includes(id)
          ? prev.mistakeIds
          : [...prev.mistakeIds, id],
      };
    });
    return correct && !alreadyDone;
  }, [state.completedIds]);

  const clearMistake = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      mistakeIds: prev.mistakeIds.filter((m) => m !== id),
    }));
  }, []);

  const toggleProfessor = useCallback(() => {
    setState((prev) => ({ ...prev, unlockAll: !prev.unlockAll }));
  }, []);

  const resetProgress = useCallback(() => {
    setState({
      ...initialState,
      lastActiveDate: today(),
      darkMode: state.darkMode,
    });
  }, [state.darkMode]);

  const toggleTheme = useCallback(() => {
    setState((prev) => ({ ...prev, darkMode: !prev.darkMode }));
  }, []);

  const isCompleted = useCallback(
    (id: string) => state.completedIds.includes(id),
    [state.completedIds],
  );

  const value: ProgressContextValue = {
    state,
    globalPercent,
    levelPercent,
    isLevelUnlocked,
    resolveChallenge,
    isCompleted,
    clearMistake,
    toggleProfessor,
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
