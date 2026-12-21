import { AlertTriangle, BookOpen, RotateCcw, X } from 'lucide-react';
import { failureJoke } from '../data/jokes';

export interface BadTablePreview {
  name: string;
  cols: string[];
}

interface Props {
  /** ID del reto (para elegir la frase de forma determinista). */
  challengeId: string;
  /** Opción elegida por el usuario. */
  chosenLabel: string;
  /** Explicación técnica real del fallo. */
  explanation: string;
  wrongTitle?: string;
  badTablePreview?: BadTablePreview;
  /** Tipo de error para afinar el humor. */
  kind?: { nf?: string; pk?: boolean; cardinality?: boolean };
  onRetry: () => void;
  onCheatsheet: () => void;
  onClose: () => void;
}

/**
 * Tarjeta pedagógica "¿Por qué falla esto?" con humor en el titular
 * y explicación técnica seria debajo.
 */
export function ErrorFeedbackModal({
  challengeId,
  chosenLabel,
  explanation,
  wrongTitle,
  badTablePreview,
  kind,
  onRetry,
  onCheatsheet,
  onClose,
}: Props) {
  const joke = failureJoke(challengeId, kind);

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-0 sm:items-center sm:p-4">
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Por qué falla esto"
        className="max-h-[92dvh] w-full max-w-md overflow-y-auto rounded-t-3xl border-2 border-error/60 bg-tarjeta shadow-2xl sm:rounded-3xl"
      >
        <div className="sticky top-0 flex items-start justify-between gap-2 border-b border-error/30 bg-error/10 px-4 py-3">
          <div>
            <p className="text-lg font-extrabold text-error">
              <AlertTriangle size={18} className="mr-1 inline align-[-3px]" aria-hidden />
              ¿Por qué falla esto?
            </p>
            <p className="mt-1 text-sm font-semibold text-texto-medio">
              Elegiste: <span className="text-amber-300">{chosenLabel}</span>
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar"
            className="tap grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-borde text-texto-medio"
          >
            <X size={18} />
          </button>
        </div>

        <div className="px-4 py-4">
          <p className="mb-3 rounded-xl bg-alerta/10 px-3 py-2 text-sm font-medium italic text-alerta">
            {joke}
          </p>

          {wrongTitle && (
            <p className="mb-2 text-base font-bold text-texto-fuerte">{wrongTitle}</p>
          )}

          <p className="text-sm leading-relaxed text-texto-medio">{explanation}</p>

          {badTablePreview && (
            <div className="mt-4 rounded-xl border border-borde bg-tarjeta2 p-3">
              <p className="mb-2 text-xs font-bold uppercase tracking-wide text-texto-suave">
                Tu diseño: tabla {badTablePreview.name}
              </p>
              <ul className="space-y-1.5">
                {badTablePreview.cols.map((col) => {
                  const bad = col.includes('❌');
                  return (
                    <li
                      key={col}
                      className={`flex items-center gap-2 rounded-lg px-2.5 py-2 text-sm font-mono ${
                        bad
                          ? 'border border-error/50 bg-error/10 text-red-300'
                          : 'border border-borde bg-tarjeta text-texto-medio'
                      }`}
                    >
                      {bad && <span aria-hidden>❌</span>}
                      {col.replace(' ❌', '')}
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </div>

        <div className="sticky bottom-0 grid grid-cols-1 gap-2 border-t border-borde bg-tarjeta px-4 py-3 pb-[calc(12px+env(safe-area-inset-bottom))] sm:grid-cols-2">
          <button
            type="button"
            onClick={onRetry}
            className="tap flex items-center justify-center gap-2 rounded-xl bg-error px-4 py-3 text-sm font-extrabold text-white active:scale-[0.98]"
          >
            <RotateCcw size={16} aria-hidden />
            Reintentar Reto
          </button>
          <button
            type="button"
            onClick={onCheatsheet}
            className="tap flex items-center justify-center gap-2 rounded-xl border border-borde bg-tarjeta2 px-4 py-3 text-sm font-bold text-texto-medio active:scale-[0.98]"
          >
            <BookOpen size={16} aria-hidden />
            Ver Chuleta
          </button>
        </div>
      </div>
    </div>
  );
}
