import { Map, LayoutGrid, AlertTriangle, BookOpen } from 'lucide-react';
import type { TabId } from '../types/dbquest';
import { useProgress } from '../hooks/useProgress';

interface Props {
  active: TabId;
  onChange: (tab: TabId) => void;
}

const tabs: { id: TabId; label: string; Icon: typeof Map }[] = [
  { id: 'mapa', label: 'Proyectos', Icon: Map },
  { id: 'crear', label: 'Crear BD', Icon: LayoutGrid },
  { id: 'fallos', label: 'Fallos', Icon: AlertTriangle },
  { id: 'chuleta', label: 'Chuleta', Icon: BookOpen },
];

/**
 * Barra de navegación fija inferior con 4 pestañas táctiles.
 */
export function BottomNav({ active, onChange }: Props) {
  const { allMistakes } = useProgress();
  const mistakes = allMistakes.length;

  return (
    <nav className="fixed bottom-0 left-1/2 z-30 w-full max-w-md -translate-x-1/2 border-t border-borde bg-tarjeta/95 pb-[env(safe-area-inset-bottom)] backdrop-blur">
      <ul className="grid grid-cols-4">
        {tabs.map(({ id, label, Icon }) => {
          const isActive = active === id;
          return (
            <li key={id}>
              <button
                type="button"
                onClick={() => onChange(id)}
                aria-current={isActive ? 'page' : undefined}
                className={`tap relative flex w-full flex-col items-center justify-center gap-0.5 px-1 py-2 text-[11px] font-semibold transition ${
                  isActive ? 'text-acierto' : 'text-texto-suave active:text-texto-medio'
                }`}
              >
                <span className="relative">
                  <Icon size={22} aria-hidden />
                  {id === 'fallos' && mistakes > 0 && (
                    <span className="absolute -right-2.5 -top-1.5 grid h-4 min-w-4 place-items-center rounded-full bg-error px-1 text-[10px] font-bold text-white">
                      {mistakes > 9 ? '9+' : mistakes}
                    </span>
                  )}
                </span>
                {label}
                {isActive && (
                  <span className="absolute inset-x-5 top-0 h-0.5 rounded-full bg-acierto" />
                )}
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
