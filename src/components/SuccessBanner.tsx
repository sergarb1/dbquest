import { CheckCircle2, ChevronRight, Sparkles } from 'lucide-react';
import { successJoke } from '../data/jokes';

interface Props {
  challengeId: string;
  /** Explicación técnica seria (la parte útil). */
  explanation: string;
  /** true si el acierto da puntos nuevos. */
  firstTime?: boolean;
  onNext: () => void;
  nextLabel?: string;
}

/**
 * Banner verde de acierto: titular con humor + explicación real + Siguiente.
 */
export function SuccessBanner({
  challengeId,
  explanation,
  firstTime = true,
  onNext,
  nextLabel = 'Siguiente',
}: Props) {
  const joke = successJoke(challengeId);

  return (
    <div
      role="status"
      className="fixed inset-x-0 bottom-0 z-40 mx-auto w-full max-w-md border-t-2 border-acierto bg-[#052e22] px-4 pt-4 pb-[calc(16px+env(safe-area-inset-bottom))] shadow-[0_-8px_30px_rgba(16,185,129,0.25)]"
    >
      <div className="flex items-start gap-3">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-acierto/20 text-acierto">
          <CheckCircle2 size={22} aria-hidden />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-base font-extrabold text-acierto">¡Acierto!</p>
          <p className="mt-0.5 text-sm font-medium italic text-emerald-200">{joke}</p>
          {firstTime && (
            <p className="mt-1 inline-flex items-center gap-1 rounded-full bg-acierto/20 px-2 py-0.5 text-xs font-bold text-emerald-200">
              <Sparkles size={12} aria-hidden />
              +10 ⭐ · tu BD te respeta
            </p>
          )}
          <p className="mt-2 text-sm leading-relaxed text-texto-medio">{explanation}</p>
        </div>
      </div>
      <button
        type="button"
        onClick={onNext}
        className="tap mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-acierto px-4 py-3.5 text-sm font-extrabold text-[#052e22] active:scale-[0.98]"
      >
        {nextLabel}
        <ChevronRight size={18} aria-hidden />
      </button>
    </div>
  );
}
