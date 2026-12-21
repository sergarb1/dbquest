import { ChevronRight, GraduationCap, HeartPulse, ShoppingBag, Users } from 'lucide-react';
import { LEVEL_DEFS, PROJECTS, projectChallengeCount } from '../../data/projects';
import { useProgress } from '../../hooks/useProgress';
import type { ProjectId, ProjectMeta } from '../../types/dbquest';

const projectIcons: Record<ProjectMeta['icon'], typeof Users> = {
  users: Users,
  'heart-pulse': HeartPulse,
  'shopping-bag': ShoppingBag,
  'graduation-cap': GraduationCap,
};

interface Props {
  onOpenProject: (projectId: ProjectId) => void;
}

/**
 * Pestaña "Mapa": lista de los cuatro proyectos temáticos con su % de avance.
 */
export function ProjectsView({ onOpenProject }: Props) {
  const { projectPercent, state } = useProgress();

  return (
    <div className="px-4 pt-4 pb-28">
      <h1 className="text-xl font-extrabold leading-tight text-texto-fuerte dark:text-texto-fuerte">
        Elige tu proyecto
      </h1>
      <p className="mt-1 text-sm text-texto-suave">
        Los mismos 7 niveles, cuatro dominios reales. Todo desbloqueado desde el minuto uno.
      </p>
      <p className="mt-1 text-xs font-semibold text-acierto">{state.points} ⭐ acumuladas</p>

      <ul className="mt-5 space-y-3">
        {PROJECTS.map((project) => {
          const pct = projectPercent(project.id);
          const total = projectChallengeCount(project.id);
          const done = pct >= 100;
          const Icon = projectIcons[project.icon];
          return (
            <li key={project.id}>
              <button
                type="button"
                onClick={() => onOpenProject(project.id)}
                className="tap w-full rounded-2xl border border-borde bg-tarjeta p-4 text-left transition active:border-info active:scale-[0.99]"
              >
                <div className="flex items-start gap-3">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-info/15 text-info">
                    <Icon size={24} aria-hidden />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="truncate text-base font-extrabold text-texto-fuerte">
                        {project.title}
                      </p>
                      <span className="shrink-0 text-xs font-bold text-texto-suave">{pct}%</span>
                    </div>
                    <p className="mt-0.5 text-xs font-semibold text-info">{project.subtitle}</p>
                    <p className="mt-1.5 text-xs leading-snug text-texto-suave">
                      {project.description}
                    </p>
                  </div>
                </div>

                <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-borde">
                  <div
                    className={`h-full rounded-full transition-all ${done ? 'bg-acierto' : 'bg-info'}`}
                    style={{ width: `${pct}%` }}
                  />
                </div>

                <div className="mt-2 flex items-center justify-between">
                  <span className="text-[11px] font-semibold text-texto-tenue">
                    {LEVEL_DEFS.length} niveles · {total} retos
                  </span>
                  <span
                    className={`flex items-center gap-1 text-[11px] font-extrabold ${
                      done ? 'text-acierto' : 'text-info'
                    }`}
                  >
                    {done ? '¡Completado! 🏆' : pct > 0 ? 'Seguir' : 'Empezar'}
                    <ChevronRight size={13} aria-hidden />
                  </span>
                </div>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
