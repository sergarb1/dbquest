import { AlertTriangle, ChevronRight, PartyPopper } from 'lucide-react';
import { useProgress } from '../hooks/useProgress';
import { level1Challenges } from '../data/level1_entities';
import { level2Challenges } from '../data/level2_pk';
import { level3Challenges } from '../data/level3_cardinality';
import { level4Challenges } from '../data/level4_fk';
import { level5Challenges } from '../data/level5_normalization';
import { level6Cases } from '../data/level6_cases';

interface ChallengeInfo {
  id: string;
  levelId: number;
  title: string;
  detail: string;
}

const allChallenges: ChallengeInfo[] = [
  ...level1Challenges.map((c) => ({
    id: c.id,
    levelId: 1,
    title: c.scenario,
    detail: c.sentence,
  })),
  ...level2Challenges.map((c) => ({
    id: c.id,
    levelId: 2,
    title: c.scenario,
    detail: `Tabla ${c.tableName}: elige la PK correcta.`,
  })),
  ...level3Challenges.map((c) => ({
    id: c.id,
    levelId: 3,
    title: c.scenario,
    detail: `${c.entityA} ${c.relationVerb} ${c.entityB} → ${c.result}`,
  })),
  ...level4Challenges.map((c) => ({
    id: c.id,
    levelId: 4,
    title: c.scenario,
    detail: c.question,
  })),
  ...level5Challenges.map((c) => ({
    id: c.id,
    levelId: 5,
    title: c.scenario,
    detail: `Tabla ${c.tableName}: caza el desastre.`,
  })),
  ...level6Cases.map((c) => ({
    id: c.id,
    levelId: 6,
    title: c.title,
    detail: c.description,
  })),
];

interface Props {
  /** Abre un reto concreto para reintentarlo. */
  onOpenChallenge: (levelId: number, challengeId: string) => void;
}

/**
 * Pestaña "Fallos": repaso de los retos fallados pendientes.
 */
export function MistakesView({ onOpenChallenge }: Props) {
  const { state } = useProgress();

  const pending = state.mistakeIds
    .map((id) => allChallenges.find((c) => c.id === id))
    .filter((c): c is ChallengeInfo => c !== undefined);

  if (pending.length === 0) {
    return (
      <div className="px-4 pt-4 pb-28">
        <h1 className="text-xl font-extrabold text-slate-100">Fallos</h1>
        <div className="mt-6 rounded-2xl border border-dashed border-acierto/50 bg-acierto/5 p-8 text-center">
          <PartyPopper size={34} className="mx-auto text-acierto" aria-hidden />
          <p className="mt-3 text-base font-extrabold text-slate-100">
            ¡Cero fallos pendientes!
          </p>
          <p className="mt-1.5 text-sm text-slate-400">
            O eres un genio del diseño de BD o aún no has empezado. 🧠
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="px-4 pt-4 pb-28">
      <div className="flex items-center gap-2">
        <h1 className="text-xl font-extrabold text-slate-100">Fallos</h1>
        <span className="grid h-6 min-w-6 place-items-center rounded-full bg-error px-1.5 text-xs font-extrabold text-white">
          {pending.length}
        </span>
      </div>
      <p className="mt-1 text-sm text-slate-400">
        Toca un reto para volver a intentarlo. Al acertar, desaparece de la lista.
      </p>

      <ul className="mt-4 space-y-2.5">
        {pending.map((c) => (
          <li key={c.id}>
            <button
              type="button"
              onClick={() => onOpenChallenge(c.levelId, c.id)}
              className="tap flex w-full items-center gap-3 rounded-2xl border border-error/40 bg-tarjeta px-3.5 py-3.5 text-left transition active:border-error active:scale-[0.99]"
            >
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-error/15 text-error">
                <AlertTriangle size={18} aria-hidden />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[11px] font-bold uppercase tracking-wide text-error">
                  Nivel {c.levelId}
                </span>
                <span className="block truncate text-sm font-extrabold text-slate-100">
                  {c.title}
                </span>
                <span className="mt-0.5 block truncate text-xs text-slate-400">{c.detail}</span>
              </span>
              <ChevronRight size={18} className="shrink-0 text-slate-500" aria-hidden />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
