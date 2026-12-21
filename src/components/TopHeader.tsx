import { useState } from 'react';
import { Database, Download, Flame, Star, Settings, Sun, Moon, RotateCcw, X, Share } from 'lucide-react';
import { useProgress } from '../hooks/useProgress';
import { usePwaInstall } from '../hooks/usePwaInstall';

/**
 * Cabecera superior: logo dbQuest, racha, puntos, instalar PWA, tema y ajustes.
 */
export function TopHeader() {
  const { state, toggleTheme, resetProgress } = useProgress();
  const { canInstall, promptInstall, showIosHint, closeIosHint } = usePwaInstall();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-borde bg-tarjeta/95 backdrop-blur">
      <div className="flex items-center justify-between gap-2 px-4 py-3">
        <div className="flex min-w-0 items-center gap-2">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-acierto/15 text-acierto">
            <Database size={20} aria-hidden />
          </span>
          <div className="min-w-0 leading-tight">
            <p className="truncate text-base font-extrabold tracking-tight text-texto-fuerte dark:text-texto-fuerte">
              dbQuest
            </p>
            <p className="hidden truncate text-[11px] text-texto-suave min-[360px]:block">
              Diseña BD
            </p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-1">
          <span
            className="flex items-center gap-0.5 rounded-full bg-alerta/15 px-2 py-1 text-[13px] font-bold text-alerta"
            title="Racha de días"
          >
            <Flame size={13} aria-hidden />
            {state.streakDays}
          </span>
          <span
            className="flex items-center gap-0.5 rounded-full bg-acierto/15 px-2 py-1 text-[13px] font-bold text-acierto"
            title="Puntos"
          >
            <Star size={13} aria-hidden />
            {state.points}
          </span>
          {canInstall && (
            <button
              type="button"
              onClick={() => void promptInstall()}
              aria-label="Instalar dbQuest"
              title="Instalar dbQuest"
              className="tap grid h-11 w-11 place-items-center rounded-xl border border-borde text-acierto active:scale-95"
            >
              <Download size={18} />
            </button>
          )}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={state.darkMode ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro'}
            className="tap grid h-11 w-11 place-items-center rounded-xl border border-borde text-texto-medio active:scale-95"
          >
            {state.darkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Ajustes"
            aria-expanded={open}
            className={`tap grid h-11 w-11 place-items-center rounded-xl border border-borde active:scale-95 ${
              open ? 'bg-tarjeta2 text-info' : 'text-texto-medio'
            }`}
          >
            <Settings size={18} />
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-borde bg-tarjeta2 px-4 py-3">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-texto-suave">
            Ajustes
          </p>
          {canInstall && (
            <button
              type="button"
              onClick={() => void promptInstall()}
              className="tap mb-2 flex w-full items-center justify-center gap-2 rounded-xl border border-acierto/40 bg-acierto/10 px-3 py-3 text-sm font-bold text-acierto active:scale-[0.99]"
            >
              <Download size={16} aria-hidden />
              Instalar dbQuest en tu móvil
            </button>
          )}
          <button
            type="button"
            onClick={() => {
              if (window.confirm('¿Seguro que quieres reiniciar TODO el progreso?')) {
                resetProgress();
                setOpen(false);
              }
            }}
            className="tap flex w-full items-center justify-center gap-2 rounded-xl border border-error/40 bg-error/10 px-3 py-3 text-sm font-bold text-error active:scale-[0.99]"
          >
            <RotateCcw size={16} aria-hidden />
            Reiniciar progreso
          </button>
        </div>
      )}

      {showIosHint && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-6">
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Instalar dbQuest en iOS"
            className="w-full max-w-sm rounded-3xl border border-borde bg-tarjeta p-5 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-2">
              <p className="flex items-center gap-2 text-base font-extrabold text-texto-fuerte">
                <Download size={18} className="text-acierto" aria-hidden />
                Instalar dbQuest
              </p>
              <button
                type="button"
                onClick={closeIosHint}
                aria-label="Cerrar instrucciones"
                className="tap grid h-10 w-10 place-items-center rounded-xl border border-borde text-texto-medio"
              >
                <X size={18} />
              </button>
            </div>
            <p className="mt-3 flex items-start gap-2 text-sm leading-relaxed text-texto-medio">
              <Share size={18} className="mt-0.5 shrink-0 text-info" aria-hidden />
              En Safari, toca el botón Compartir y después “Añadir a pantalla de inicio”. Así
              tendrás dbQuest a un toque, como una app.
            </p>
            <button
              type="button"
              onClick={closeIosHint}
              className="tap mt-4 w-full rounded-xl bg-acierto px-4 py-3 text-sm font-extrabold text-[#052e22] active:scale-[0.98]"
            >
              Entendido
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
