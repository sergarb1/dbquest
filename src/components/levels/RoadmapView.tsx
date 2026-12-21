import {
  ArrowLeft,
  CheckCircle2,
  Play,
  BookOpen,
  Trophy,
  KeyRound,
  GitBranch,
  Link2,
  Scissors,
  Users,
  HeartPulse,
  ShoppingBag,
  GraduationCap,
  LayoutList,
} from 'lucide-react';
import { LEVEL_DEFS, PROJECTS, projectChallengeCount, levelChallengeCount } from '../../data/projects';
import { useProgress } from '../../hooks/useProgress';
import type { ProjectId } from '../../types/dbquest';

interface Props {
  projectId: ProjectId;
  onBack: () => void;
  onStartLevel: (levelId: number) => void;
}

const levelIcons = [BookOpen, KeyRound, GitBranch, Link2, Scissors, LayoutList, Trophy];

const projectIcons = {
  users: Users,
  'heart-pulse': HeartPulse,
  'shopping-bag': ShoppingBag,
  'graduation-cap': GraduationCap,
} as const;

/**
 * Mapa vertical de un proyecto: sus 7 niveles, todos abiertos, con % y estrellas.
 */
export function RoadmapView({ projectId, onBack, onStartLevel }: Props) {
  const { projectPercent, levelPercent, state } = useProgress();

  const project = PROJECTS.find((p) => p.id === projectId) ?? PROJECTS[0];
  const ProjectIcon = projectIcons[project.icon];
  const pctProject = projectPercent(projectId);
  const totalChallenges = projectChallengeCount(projectId);

  return (
    <div className="px-4 pt-4 pb-28">
      <button
        type="button"
        onClick={onBack}
        className="tap flex items-center gap-1 rounded-xl border border-borde px-3 py-2 text-sm font-bold text-texto-medio"
      >
        <ArrowLeft size={16} aria-hidden />
        Proyectos
      </button>

      <div className="mt-4 flex items-center gap-4">
        <ProgressRing percent={pctProject} />
        <div className="min-w-0">
          <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-info">
            <ProjectIcon size={14} aria-hidden />
            {project.subtitle}
          </p>
          <h1 className="mt-0.5 truncate text-xl font-extrabold leading-tight text-texto-fuerte">
            {project.title}
          </h1>
          <p className="mt-1 text-sm text-texto-suave">
            {LEVEL_DEFS.length} niveles · {totalChallenges} retos · {state.points} ⭐
          </p>
          <p className="mt-1 text-xs font-semibold text-acierto">
            {pctProject === 100
              ? '¡Proyecto completado! 🏆'
              : `Vas por el ${pctProject}%`}
          </p>
        </div>
      </div>

      <ol className="relative mt-6 ml-5 border-l-2 border-borde pl-6">
        {LEVEL_DEFS.map((lvl, i) => {
          const pct = levelPercent(projectId, lvl.id);
          const done = pct >= 100;
          const inCourse = pct > 0 && !done;
          const Icon = levelIcons[i] ?? BookOpen;
          const total = levelChallengeCount(projectId, lvl.id);
          return (
            <li key={lvl.id} className="relative mb-4 last:mb-0">
              {/* Nodo circular en la línea */}
              <span
                className={`absolute -left-[38px] top-4 grid h-9 w-9 place-items-center rounded-full border-2 ${
                  done
                    ? 'border-acierto bg-acierto text-[#052e22]'
                    : 'border-info bg-tarjeta text-info'
                }`}
              >
                {done ? <CheckCircle2 size={18} /> : <Icon size={16} />}
              </span>

              <button
                type="button"
                onClick={() => onStartLevel(lvl.id)}
                className="tap w-full rounded-2xl border border-borde bg-tarjeta p-3.5 text-left transition active:border-info active:scale-[0.99]"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-sm font-extrabold text-texto-fuerte">
                      Nivel {lvl.id} · {lvl.title}
                    </p>
                    <p className="mt-0.5 text-xs leading-snug text-texto-suave">{lvl.subtitle}</p>
                  </div>
                  <span className="shrink-0 text-xs font-bold text-texto-suave">{pct}%</span>
                </div>

                <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-borde">
                  <div
                    className={`h-full rounded-full transition-all ${done ? 'bg-acierto' : 'bg-info'}`}
                    style={{ width: `${pct}%` }}
                  />
                </div>

                <div className="mt-2 flex items-center justify-between">
                  <span className="text-[11px] font-semibold text-texto-tenue">{total} retos</span>
                  {done ? (
                    <span className="flex items-center gap-1 text-[11px] font-extrabold text-acierto">
                      <CheckCircle2 size={13} aria-hidden />
                      ¡Completado!
                    </span>
                  ) : (
                    <span className="flex items-center gap-1 text-[11px] font-extrabold text-info">
                      <Play size={12} aria-hidden />
                      {inCourse ? 'En curso' : 'Empezar'}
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
      <span className="absolute inset-0 grid place-items-center text-base font-extrabold text-texto-fuerte">
        {percent}%
      </span>
    </div>
  );
}
