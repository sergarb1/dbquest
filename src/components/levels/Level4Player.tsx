import { useMemo, useState } from 'react';
import { ArrowLeft, BookOpen } from 'lucide-react';
import { level4Challenges } from '../../data/level4_fk';
import { useProgress } from '../../hooks/useProgress';
import { MiniERDiagram } from '../MiniERDiagram';
import { SuccessBanner } from '../SuccessBanner';
import { ErrorFeedbackModal } from '../ErrorFeedbackModal';
import type { PlayerProps } from './Level1Player';

type Feedback =
  | { type: 'ok'; firstTime: boolean }
  | { type: 'ko'; optionIdx: number };

function cardinalityLabels(c: '1:1' | '1:N' | 'N:1' | 'N:M'): { left: string; right: string } {
  if (c === '1:1') return { left: '1', right: '1' };
  if (c === '1:N') return { left: '1', right: 'N' };
  if (c === 'N:1') return { left: 'N', right: '1' };
  return { left: 'N', right: 'N' };
}

/**
 * Nivel 4 — diagrama ER + elegir dónde va la FK o cómo romper el N:M.
 */
export function Level4Player({ projectId, onlyId, onExit, onOpenCheatsheet }: PlayerProps) {
  const { resolveChallenge } = useProgress();
  const list = useMemo(
    () =>
      level4Challenges.filter(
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
        <p>¡FKs al lugar correcto! Ninguna clave ajena extraviada.</p>
        <button type="button" onClick={onExit} className="tap mt-4 rounded-xl bg-acierto px-4 py-3 font-bold text-[#052e22]">
          Volver al mapa
        </button>
      </div>
    );
  }

  const labels = cardinalityLabels(challenge.cardinality);

  function choose(optionIdx: number) {
    const opt = challenge.options[optionIdx];
    if (opt.isCorrect) {
      const firstTime = resolveChallenge(challenge.id, true);
      setFeedback({ type: 'ok', firstTime });
    } else {
      resolveChallenge(challenge.id, false);
      setFeedback({ type: 'ko', optionIdx });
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

  const koOpt = feedback?.type === 'ko' ? challenge.options[feedback.optionIdx] : null;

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
        <p className="mt-2 text-sm leading-relaxed text-texto-suave">{challenge.description}</p>

        <div className="mt-3">
          <MiniERDiagram
            entityA={challenge.entityA}
            entityB={challenge.entityB}
            relationVerb={challenge.relationVerb}
            leftLabel={labels.left}
            rightLabel={labels.right}
            result={challenge.cardinality}
          />
        </div>

        <h2 className="mt-4 text-lg font-extrabold leading-snug text-texto-fuerte">
          {challenge.question}
        </h2>

        <div className="mt-3 space-y-2.5">
          {challenge.options.map((opt, i) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => choose(i)}
              disabled={feedback !== null}
              className="tap w-full rounded-2xl border border-borde bg-tarjeta px-4 py-3.5 text-left text-sm font-bold text-texto-fuerte transition active:border-info active:scale-[0.99]"
            >
              <span className="mr-2 inline-grid h-7 w-7 place-items-center rounded-lg bg-info/15 text-xs font-extrabold text-info align-middle">
                {String.fromCharCode(65 + i)}
              </span>
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {feedback?.type === 'ok' && (
        <SuccessBanner
          challengeId={challenge.id}
          explanation={challenge.successExplanation}
          firstTime={feedback.firstTime}
          onNext={next}
          nextLabel={idx + 1 < list.length ? 'Siguiente reto' : 'Terminar nivel'}
        />
      )}

      {feedback?.type === 'ko' && koOpt && (
        <ErrorFeedbackModal
          challengeId={challenge.id}
          chosenLabel={koOpt.label}
          explanation={
            koOpt.wrongExplanation ??
            'Repasa la regla: en 1:N la FK vive en el lado N; en N:M hacemos tabla puente.'
          }
          wrongTitle={koOpt.wrongTitle}
          badTablePreview={koOpt.badTablePreview}
          onRetry={() => setFeedback(null)}
          onCheatsheet={onOpenCheatsheet}
          onClose={() => setFeedback(null)}
        />
      )}
    </div>
  );
}
