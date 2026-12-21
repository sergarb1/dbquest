import { useState } from 'react';
import { Database, Flame, Star, Settings, Sun, Moon, RotateCcw, GraduationCap } from 'lucide-react';
import { useProgress } from '../hooks/useProgress';

/**
 * Cabecera superior: logo dbQuest, racha, puntos, tema y ajustes.
 */
export function TopHeader() {
  const { state, toggleTheme, toggleProfessor, resetProgress } = useProgress();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-borde bg-tarjeta/95 backdrop-blur">
      <div className="flex items-center justify-between gap-2 px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-acierto/15 text-acierto">
            <Database size={20} aria-hidden />
          </span>
          <div className="leading-tight">
            <p className="text-base font-extrabold tracking-tight text-slate-100 dark:text-slate-100">
              dbQuest
            </p>
            <p className="text-[11px] text-slate-400">Diseña BD como un pro</p>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <span
            className="flex items-center gap-1 rounded-full bg-alerta/15 px-2.5 py-1 text-sm font-bold text-alerta"
            title="Racha de días"
          >
            <Flame size={14} aria-hidden />
            {state.streakDays}
          </span>
          <span
            className="flex items-center gap-1 rounded-full bg-acierto/15 px-2.5 py-1 text-sm font-bold text-acierto"
            title="Puntos"
          >
            <Star size={14} aria-hidden />
            {state.points}
          </span>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={state.darkMode ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro'}
            className="tap grid h-11 w-11 place-items-center rounded-xl border border-borde text-slate-300 active:scale-95"
          >
            {state.darkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Ajustes"
            aria-expanded={open}
            className={`tap grid h-11 w-11 place-items-center rounded-xl border border-borde active:scale-95 ${
              open ? 'bg-tarjeta2 text-info' : 'text-slate-300'
            }`}
          >
            <Settings size={18} />
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-borde bg-tarjeta2 px-4 py-3">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-400">
            Ajustes
          </p>
          <label className="flex items-center justify-between gap-3 rounded-xl bg-tarjeta px-3 py-3">
            <span className="flex items-center gap-2 text-sm font-medium text-slate-200">
              <GraduationCap size={16} className="text-info" aria-hidden />
              Modo profesor (desbloquear todo)
            </span>
            <input
              type="checkbox"
              checked={state.unlockAll}
              onChange={toggleProfessor}
              className="h-6 w-11 shrink-0 appearance-none rounded-full bg-borde transition checked:bg-acierto before:block before:h-5 before:w-5 before:translate-x-0.5 before:translate-y-0.5 before:rounded-full before:bg-white before:transition checked:before:translate-x-5"
            />
          </label>
          <button
            type="button"
            onClick={() => {
              if (window.confirm('¿Seguro que quieres reiniciar TODO el progreso?')) {
                resetProgress();
                setOpen(false);
              }
            }}
            className="tap mt-2 flex w-full items-center justify-center gap-2 rounded-xl border border-error/40 bg-error/10 px-3 py-3 text-sm font-bold text-error active:scale-[0.99]"
          >
            <RotateCcw size={16} aria-hidden />
            Reiniciar progreso
          </button>
        </div>
      )}
    </header>
  );
}
