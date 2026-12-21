import { useMemo, useState } from 'react';
import { ArrowLeft, BookOpen } from 'lucide-react';
import { level3Challenges } from '../../data/level3_cardinality';
import { useProgress } from '../../hooks/useProgress';
import { CardinalityQuiz } from './CardinalityQuiz';
import { SuccessBanner } from '../SuccessBanner';
import { ErrorFeedbackModal } from '../ErrorFeedbackModal';
import type { PlayerProps } from './Level1Player';

type Feedback =
  | { type: 'ok'; firstTime: boolean }
  | { type: 'ko'; chosenLabel: string };

/**
 * Nivel 3 — dos preguntas Sí/No, la pregunta de cardinalidad final y el
 * diagrama ER dibujado en vivo.
 */
export function Level3Player({ projectId, onlyId, onExit, onOpenCheatsheet }: PlayerProps) {
  const { resolveChallenge } = useProgress();
  const list = useMemo(
    () =>
      level3Challenges.filter(
        (c) => c.project === projectId && (!onlyId || c.id === onlyId),
      ),
    [projectId, onlyId],
  );

  const [idx, setIdx] = useState(0);
  const [attempt, setAttempt] = useState(0);
  const [feedback, setFeedback] = useState<Feedback | null>(null);

  const challenge = list[idx];
  if (!challenge) {
    return (
      <div className="p-6 text-center text-texto-medio">
        <p>¡Cardinalidades dominadas! 1:1, 1:N y N:M no tienen secretos.</p>
        <button type="button" onClick={onExit} className="tap mt-4 rounded-xl bg-acierto px-4 py-3 font-bold text-[#052e22]">
          Volver al mapa
        </button>
      </div>
    );
  }

  function onDone(correct: boolean, chosenSummary: string) {
    if (correct) {
      const firstTime = resolveChallenge(challenge.id, true);
      setFeedback({ type: 'ok', firstTime });
    } else {
      resolveChallenge(challenge.id, false);
      setFeedback({ type: 'ko', chosenLabel: chosenSummary });
    }
  }

  function next() {
    if (idx + 1 < list.length) {
      setIdx(idx + 1);
      setFeedback(null);
      setAttempt((a) => a + 1);
    } else {
      onExit();
    }
  }

  function retry() {
    setFeedback(null);
    setAttempt((a) => a + 1);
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
        <h2 className="mt-3 text-lg font-extrabold leading-snug text-texto-fuerte">
          Responde las dos preguntas, di la cardinalidad y acepta
        </h2>

        <div className="mt-3">
          <CardinalityQuiz
            key={`${challenge.id}-${attempt}`}
            data={{
              entityA: challenge.entityA,
              entityB: challenge.entityB,
              relationVerb: challenge.relationVerb,
              qAToB: challenge.qAToB,
              ansAToB: challenge.ansAToB,
              qBToA: challenge.qBToA,
              ansBToA: challenge.ansBToA,
              result: challenge.result,
            }}
            onDone={onDone}
          />
        </div>
      </div>

      {feedback?.type === 'ok' && (
        <SuccessBanner
          challengeId={challenge.id}
          explanation={challenge.explanation}
          firstTime={feedback.firstTime}
          onNext={next}
          nextLabel={idx + 1 < list.length ? 'Siguiente reto' : 'Terminar nivel'}
        />
      )}

      {feedback?.type === 'ko' && (
        <ErrorFeedbackModal
          challengeId={challenge.id}
          kind={{ cardinality: true }}
          chosenLabel={feedback.chosenLabel}
          explanation={challenge.wrongExplanation}
          onRetry={retry}
          onCheatsheet={onOpenCheatsheet}
          onClose={retry}
        />
      )}
    </div>
  );
}
