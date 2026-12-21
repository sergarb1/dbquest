import { useMemo, useState } from 'react';
import { ArrowLeft, BookOpen, KeyRound } from 'lucide-react';
import { level2Challenges } from '../../data/level2_pk';
import { useProgress } from '../../hooks/useProgress';
import { SuccessBanner } from '../SuccessBanner';
import { ErrorFeedbackModal } from '../ErrorFeedbackModal';
import type { PlayerProps } from './Level1Player';

type Feedback =
  | { type: 'ok'; firstTime: boolean }
  | { type: 'ko'; chosenLabel: string; explanation: string };

/**
 * Nivel 2 — mini-tabla con datos reales: elige la PK correcta.
 */
export function Level2Player({ projectId, onlyId, onExit, onOpenCheatsheet }: PlayerProps) {
  const { resolveChallenge } = useProgress();
  const list = useMemo(
    () =>
      level2Challenges.filter(
        (c) => c.project === projectId && (!onlyId || c.id === onlyId),
      ),
    [projectId, onlyId],
  );

  const [idx, setIdx] = useState(0);
  const [feedback, setFeedback] = useState<Feedback | null>(null);

  const challenge = list[idx];
  if (!challenge) {
    return (
      <div className="p-6 text-center text-texto-medio">
        <p>¡Nivel 2 completado! Tu PK está impecable.</p>
        <button type="button" onClick={onExit} className="tap mt-4 rounded-xl bg-acierto px-4 py-3 font-bold text-[#052e22]">
          Volver al mapa
        </button>
      </div>
    );
  }

  function choose(optionIdx: number) {
    const opt = challenge.options[optionIdx];
    if (opt.isCorrect) {
      const firstTime = resolveChallenge(challenge.id, true);
      setFeedback({ type: 'ok', firstTime });
    } else {
      resolveChallenge(challenge.id, false);
      setFeedback({
        type: 'ko',
        chosenLabel: opt.label,
        explanation: opt.explanation,
      });
    }
  }

  function next() {
    if (idx + 1 < list.length) {
      setIdx(idx + 1);
      setFeedback(null);
    } else {
      onExit();
    }
  }

  function retry() {
    setFeedback(null);
  }

  return (
    <div className="min-h-full pb-40">
      <div className="flex items-center justify-between px-4 pt-3">
        <button
          type="button"
          onClick={onExit}
          className="tap flex items-center gap-1 rounded-xl border border-borde px-3 py-2 text-sm font-bold text-texto-medio"
        >
          <ArrowLeft size={16} aria-hidden />
          Mapa
        </button>
        <span className="text-xs font-bold text-texto-suave">
          Reto {idx + 1} / {list.length}
        </span>
        <button
          type="button"
          onClick={onOpenCheatsheet}
          className="tap flex items-center gap-1 rounded-xl border border-borde px-3 py-2 text-sm font-bold text-info"
        >
          <BookOpen size={16} aria-hidden />
          Chuleta
        </button>
      </div>

      <div className="mt-3 h-1.5 w-full bg-borde">
        <div
          className="h-full bg-acierto transition-all"
          style={{ width: `${((idx + (feedback?.type === 'ok' ? 1 : 0)) / list.length) * 100}%` }}
        />
      </div>

      <div className="px-4 pt-4">
        <span className="inline-block rounded-full bg-info/15 px-3 py-1 text-xs font-bold text-info">
          {challenge.scenario}
        </span>
        <h2 className="mt-3 flex items-start gap-2 text-lg font-extrabold leading-snug text-texto-fuerte">
          <KeyRound size={20} className="mt-0.5 shrink-0 text-alerta" aria-hidden />
          ¿Qué columna (o combinación) usarías como Clave Primaria?
        </h2>

        {/* Mini-tabla */}
        <div className="mt-3 overflow-x-auto rounded-2xl border border-borde bg-tarjeta2">
          <table className="w-full min-w-[420px] border-collapse text-sm">
            <thead>
              <tr className="border-b border-borde">
                {challenge.columns.map((c) => (
                  <th
                    key={c}
                    className="px-3 py-2.5 text-left font-mono text-xs font-bold text-info"
                  >
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {challenge.rows.map((row, ri) => (
                <tr key={ri} className="border-b border-borde/50 last:border-0">
                  {row.map((cell, ci) => (
                    <td
                      key={ci}
                      className="px-3 py-2 font-mono text-xs text-texto-medio"
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-4 space-y-2.5">
          {challenge.options.map((opt, i) => (
            <button
              key={opt.label}
              type="button"
              onClick={() => choose(i)}
              disabled={feedback !== null}
              className="tap flex w-full items-center gap-3 rounded-2xl border border-borde bg-tarjeta px-4 py-3.5 text-left text-sm font-bold text-texto-fuerte transition active:border-info active:scale-[0.99]"
            >
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-alerta/15 text-xs font-extrabold text-alerta">
                {String.fromCharCode(65 + i)}
              </span>
              <span className="font-mono">{opt.label}</span>
            </button>
          ))}
        </div>
      </div>

      {feedback?.type === 'ok' && (
        <SuccessBanner
          challengeId={challenge.id}
          explanation={
            challenge.options.find((o) => o.isCorrect)?.explanation ?? '¡PK correcta!'
          }
          firstTime={feedback.firstTime}
          onNext={next}
          nextLabel={idx + 1 < list.length ? 'Siguiente reto' : 'Terminar nivel'}
        />
      )}

      {feedback?.type === 'ko' && (
        <ErrorFeedbackModal
          challengeId={challenge.id}
          kind={{ pk: true }}
          chosenLabel={feedback.chosenLabel}
          explanation={feedback.explanation}
          onRetry={retry}
          onCheatsheet={onOpenCheatsheet}
          onClose={retry}
        />
      )}
    </div>
  );
}
