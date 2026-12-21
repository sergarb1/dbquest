import { useMemo, useState } from 'react';
import { ArrowLeft, BookOpen } from 'lucide-react';
import { level1Challenges } from '../../data/level1_entities';
import { useProgress } from '../../hooks/useProgress';
import { TokenClassifier, type TokenError } from './TokenClassifier';
import { SuccessBanner } from '../SuccessBanner';
import { ErrorFeedbackModal } from '../ErrorFeedbackModal';
import type { ProjectId } from '../../types/dbquest';

export interface PlayerProps {
  /** Proyecto cuyos retos se juegan. */
  projectId: ProjectId;
  /** Si se pasa, solo se juega este reto (modo reintento desde "Fallos"). */
  onlyId?: string;
  /** Sale del player (vuelve al mapa o cierra el reintento). */
  onExit: () => void;
  /** Abre la chuleta del nivel. */
  onOpenCheatsheet: () => void;
}

type Feedback =
  | { type: 'ok'; firstTime: boolean }
  | { type: 'ko'; chosenLabel: string; explanation: string };

/**
 * Nivel 1 — tocar palabra y clasificar: Entidad / Atributo / Ruido.
 */
export function Level1Player({ projectId, onlyId, onExit, onOpenCheatsheet }: PlayerProps) {
  const { resolveChallenge } = useProgress();
  const list = useMemo(
    () =>
      level1Challenges.filter(
        (c) => c.project === projectId && (!onlyId || c.id === onlyId),
      ),
    [projectId, onlyId],
  );

  const [idx, setIdx] = useState(0);
  const [attempt, setAttempt] = useState(0);
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [err, setErr] = useState<TokenError | null>(null);

  const challenge = list[idx];
  if (!challenge) {
    return (
      <div className="p-6 text-center text-texto-medio">
        <p>¡Has terminado todos los retos de este nivel!</p>
        <button type="button" onClick={onExit} className="tap mt-4 rounded-xl bg-acierto px-4 py-3 font-bold text-[#052e22]">
          Volver al mapa
        </button>
      </div>
    );
  }

  function onRoundEnd(firstError: TokenError | null) {
    if (firstError) {
      resolveChallenge(challenge.id, false);
      setErr(firstError);
      setFeedback({
        type: 'ko',
        chosenLabel: `${firstError.chosen} (“${firstError.tokenText}”)`,
        explanation: firstError.explanation,
      });
    } else {
      const firstTime = resolveChallenge(challenge.id, true);
      setFeedback({ type: 'ok', firstTime });
    }
  }

  function next() {
    if (idx + 1 < list.length) {
      setIdx(idx + 1);
      setFeedback(null);
      setErr(null);
      setAttempt(0);
    } else {
      onExit();
    }
  }

  function retry() {
    setFeedback(null);
    setErr(null);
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
          Toca cada palabra y clasifícala: ¿es entidad, atributo o ruido?
        </h2>
        <p className="mt-2 rounded-2xl border border-borde bg-tarjeta2 p-3 text-sm leading-relaxed text-texto-medio">
          {challenge.sentence}
        </p>

        <div className="mt-4">
          <TokenClassifier
            key={`${challenge.id}-${attempt}`}
            tokens={challenge.tokens}
            onRoundEnd={onRoundEnd}
          />
        </div>
      </div>

      {feedback?.type === 'ok' && (
        <SuccessBanner
          challengeId={challenge.id}
          explanation={challenge.tokens
            .map((t) => t.explanation)
            .filter(Boolean)
            .slice(0, 2)
            .join(' ') || '¡Reto completado! Sigue así.'}
          firstTime={feedback.firstTime}
          onNext={next}
          nextLabel={idx + 1 < list.length ? 'Siguiente reto' : 'Terminar nivel'}
        />
      )}

      {feedback?.type === 'ko' && (
        <ErrorFeedbackModal
          challengeId={challenge.id}
          chosenLabel={feedback.chosenLabel}
          explanation={
            err?.explanation ??
            'Revisa la diferencia entre entidades (objetos con ficha) y atributos (columnas).'
          }
          onRetry={retry}
          onCheatsheet={onOpenCheatsheet}
          onClose={retry}
        />
      )}
    </div>
  );
}
