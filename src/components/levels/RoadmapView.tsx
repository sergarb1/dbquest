import { Lock, CheckCircle2, Play, BookOpen, Trophy, KeyRound, GitBranch, Link2, Scissors } from 'lucide-react';
import { useProgress, levelTotals } from '../../hooks/useProgress';
import type { LevelMeta } from '../../types/dbquest';

const levels: LevelMeta[] = [
  {
    id: 1,
    title: 'Entidad, atributo o ruido',
    subtitle: 'Aprende a mirar una frase como un diseñador de BD',
    total: levelTotals[1],
  },
  {
    id: 2,
    title: 'Elige la Clave Primaria',
    subtitle: 'La columna que identifica cada fila sin ambigüedad',
    total: levelTotals[2],
    requiredLevelId: 1,
  },
  {
    id: 3,
    title: 'Cardinalidades 1:1, 1:N, N:M',
    subtitle: 'Dos preguntas Sí/No y tienes la respuesta',
    total: levelTotals[3],
    requiredLevelId: 2,
  },
  {
    id: 4,
    title: 'Claves ajenas y puentes',
    subtitle: 'Dónde vive la FK y cuándo romper un N:M',
    total: levelTotals[4],
    requiredLevelId: 3,
  },
  {
    id: 5,
    title: 'Caza el desastre (1FN–3FN)',
    subtitle: 'Normaliza antes de que llegue a producción',
    total: levelTotals[5],
    requiredLevelId: 4,
  },
  {
    id: 6,
    title: 'Caso completo + DDL',
    subtitle: 'Del diagrama al CREATE TABLE de verdad',
    total: levelTotals[6],
    requiredLevelId: 5,
  },
];

interface Props {
  onStartLevel: (levelId: number) => void;
}

const icons = [BookOpen, KeyRound, GitBranch, Link2, Scissors, Trophy];

/**
 * Mapa vertical de aprendizaje: niveles 1-6 con % , estrellas y candados.
 */
export function RoadmapView({ onStartLevel }: Props) {
  const { globalPercent, levelPercent, isLevelUnlocked, state } = useProgress();

  return (
    <div className="px-4 pt-4 pb-28">
      <div className="flex items-center gap-4">
        <ProgressRing percent={globalPercent} />
        <div>
          <h1 className="text-xl font-extrabold leading-tight text-slate-100">
            Ruta de Aprendizaje
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            6 niveles · {Object.values(levelTotals).reduce((a, b) => a + b, 0)} retos ·{' '}
            {state.points} ⭐
          </p>
          <p className="mt-1 text-xs font-semibold text-acierto">
            {globalPercent === 100 ? '¡Ruta completada! 🏆' : `Vas por el ${globalPercent}%`}
          </p>
        </div>
      </div>

      <ol className="relative mt-6 ml-5 border-l-2 border-borde pl-6">
        {levels.map((lvl, i) => {
          const unlocked = isLevelUnlocked(lvl.id);
          const pct = levelPercent(lvl.id);
          const done = pct >= 100;
          const inCourse = pct > 0 && !done;
          const Icon = icons[i];
          return (
            <li key={lvl.id} className="relative mb-4 last:mb-0">
              {/* Nodo circular en la línea */}
              <span
                className={`absolute -left-[38px] top-4 grid h-9 w-9 place-items-center rounded-full border-2 ${
                  done
                    ? 'border-acierto bg-acierto text-[#052e22]'
                    : unlocked
                      ? 'border-info bg-tarjeta text-info'
                      : 'border-borde bg-tarjeta text-slate-500'
                }`}
              >
                {done ? <CheckCircle2 size={18} /> : unlocked ? <Icon size={16} /> : <Lock size={15} />}
              </span>

              <button
                type="button"
                disabled={!unlocked}
                onClick={() => onStartLevel(lvl.id)}
                className={`tap w-full rounded-2xl border p-3.5 text-left transition ${
                  unlocked
                    ? 'border-borde bg-tarjeta active:border-info active:scale-[0.99]'
                    : 'border-borde/60 bg-tarjeta/50 opacity-70'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-sm font-extrabold text-slate-100">
                      Nivel {lvl.id} · {lvl.title}
                    </p>
                    <p className="mt-0.5 text-xs leading-snug text-slate-400">{lvl.subtitle}</p>
                  </div>
                  <span className="shrink-0 text-xs font-bold text-slate-400">
                    {pct}%
                  </span>
                </div>

                <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-borde">
                  <div
                    className={`h-full rounded-full transition-all ${done ? 'bg-acierto' : 'bg-info'}`}
                    style={{ width: `${pct}%` }}
                  />
                </div>

                <div className="mt-2 flex items-center justify-between">
                  <span className="text-[11px] font-semibold text-slate-500">
                    {lvl.total} retos
                  </span>
                  {done ? (
                    <span className="flex items-center gap-1 text-[11px] font-extrabold text-acierto">
                      <CheckCircle2 size={13} aria-hidden />
                      ¡Completado!
                    </span>
                  ) : unlocked ? (
                    <span className="flex items-center gap-1 text-[11px] font-extrabold text-info">
                      <Play size={12} aria-hidden />
                      {inCourse ? 'En curso' : 'Empezar'}
                    </span>
                  ) : (
                    <span className="flex items-center gap-1 text-[11px] font-bold text-slate-500">
                      <Lock size={12} aria-hidden />
                      Bloqueado · Requiere Nivel {lvl.requiredLevelId}
                    </span>
                  )}
                </div>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

function ProgressRing({ percent }: { percent: number }) {
  const r = 34;
  const c = 2 * Math.PI * r;
  const offset = c - (percent / 100) * c;
  return (
    <div className="relative h-20 w-20 shrink-0">
      <svg viewBox="0 0 80 80" className="h-20 w-20 -rotate-90">
        <circle cx="40" cy="40" r={r} fill="none" stroke="#334155" strokeWidth="8" />
        <circle
          cx="40"
          cy="40"
          r={r}
          fill="none"
          stroke="#10b981"
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={offset}
          className="transition-all duration-500"
        />
      </svg>
      <span className="absolute inset-0 grid place-items-center text-base font-extrabold text-slate-100">
        {percent}%
      </span>
    </div>
  );
}
