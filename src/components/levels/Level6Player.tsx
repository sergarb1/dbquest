import { useMemo, useState } from 'react';
import { ArrowLeft, BookOpen, Check, Table2 } from 'lucide-react';
import { level6Tables } from '../../data/level6_tables';
import { useProgress } from '../../hooks/useProgress';
import { SuccessBanner } from '../SuccessBanner';
import { ErrorFeedbackModal } from '../ErrorFeedbackModal';
import type { DesignChallenge } from '../../types/dbquest';
import type { PlayerProps } from './Level1Player';

type Feedback =
  | { type: 'ok'; firstTime: boolean }
  | { type: 'ko'; chosenLabel: string; explanation: string };

/**
 * Nivel 6 — Decide las tablas: cada reto trae varias decisiones con dos opciones,
 * se eligen todas y se aceptan. Solo se supera si todas son correctas.
 */
export function Level6Player({ projectId, onlyId, onExit, onOpenCheatsheet }: PlayerProps) {
  const { resolveChallenge } = useProgress();
  const list = useMemo(
    () =>
      level6Tables.filter(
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
        <p>¡Ya decides las tablas como un diseñador! Nada de columnas con comas.</p>
        <button
          type="button"
          onClick={onExit}
          className="tap mt-4 rounded-xl bg-acierto px-4 py-3 font-bold text-[#052e22]"
        >
          Volver al mapa
        </button>
      </div>
    );
  }

  function onAccept(correct: boolean, chosenSummary: string, wrongDetails: string[]) {
    if (correct) {
      const firstTime = resolveChallenge(challenge.id, true);
      setFeedback({ type: 'ok', firstTime });
      return;
    }
    resolveChallenge(challenge.id, false);
    setFeedback({
      type: 'ko',
      chosenLabel: chosenSummary,
      explanation: [challenge.wrongExplanation, ...wrongDetails].filter(Boolean).join(' '),
    });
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
          {challenge.title}
        </h2>
        <p className="mt-2 rounded-2xl border border-borde bg-tarjeta2 p-3 text-sm leading-relaxed text-texto-medio">
          {challenge.description}
        </p>

        <div className="mt-4">
          <DesignBoard
            key={`${challenge.id}-${attempt}`}
            challenge={challenge}
            onAccept={onAccept}
          />
        </div>

        {feedback?.type === 'ok' && (
          <div className="mt-4 rounded-2xl border border-acierto/50 bg-acierto/10 p-3">
            <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-acierto">
              <Table2 size={14} aria-hidden />
              Tablas resultantes
            </p>
            <ul className="mt-2 space-y-2">
              {challenge.finalTables.map((t) => (
                <li key={t.name} className="rounded-xl border border-borde bg-tarjeta p-2.5">
                  <p className="text-xs font-extrabold text-texto-fuerte">{t.name}</p>
                  <p className="mt-1 font-mono text-[11px] leading-relaxed text-texto-suave">
                    {t.cols.join(' · ')}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        )}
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

      {feedback?.type === 'ko' && (
        <ErrorFeedbackModal
          challengeId={challenge.id}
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

/**
 * Tarjetas de decisión del reto. Guarda la opción elegida en cada una
 * y solo deja aceptar cuando están todas decididas.
 */
function DesignBoard({
  challenge,
  onAccept,
}: {
  challenge: DesignChallenge;
  onAccept: (correct: boolean, chosenSummary: string, wrongDetails: string[]) => void;
}) {
  const [picks, setPicks] = useState<(number | null)[]>(
    () => challenge.decisions.map(() => null),
  );
  const [sent, setSent] = useState(false);

  const total = challenge.decisions.length;
  const decided = picks.filter((p) => p !== null).length;
  const allPicked = decided === total;

  function choose(decisionIndex: number, optionIndex: number) {
    if (sent) return;
    setPicks((prev) => prev.map((p, i) => (i === decisionIndex ? optionIndex : p)));
  }

  function accept() {
    if (!allPicked || sent) return;
    setSent(true);
    const wrongDetails: string[] = [];
    const chosenSummary = challenge.decisions
      .map((d, i) => {
        const option = d.options[picks[i] ?? 0];
        if (!option.isCorrect) wrongDetails.push(option.explanation);
        return option.label;
      })
      .join(' / ');

    const correct = wrongDetails.length === 0;
    window.setTimeout(() => onAccept(correct, chosenSummary, wrongDetails), 350);
  }

  return (
    <div className="space-y-3">
      {challenge.decisions.map((decision, di) => {
        const picked = picks[di];
        return (
          <div
            key={decision.question}
            className={`rounded-2xl border p-3 transition ${
              picked !== null ? 'border-acierto/40 bg-acierto/5' : 'border-borde bg-tarjeta2'
            }`}
          >
            <p className="text-xs font-bold uppercase tracking-wide text-texto-suave">
              Decisión {di + 1} de {challenge.decisions.length}
            </p>
            <p className="mt-1 text-sm font-semibold text-texto-fuerte">{decision.question}</p>
            <div className="mt-2 space-y-2">
              {decision.options.map((option, oi) => {
                const chosen = picked === oi;
                return (
                  <button
                    key={option.label}
                    type="button"
                    onClick={() => choose(di, oi)}
                    aria-pressed={chosen}
                    className={`tap w-full rounded-xl border px-3 py-3 text-left transition active:scale-[0.99] ${
                      chosen
                        ? 'border-info bg-info/15'
                        : 'border-borde bg-tarjeta active:border-info'
                    }`}
                  >
                    <span className="flex items-start gap-2">
                      <span
                        className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border ${
                          chosen
                            ? 'border-info bg-info text-white'
                            : 'border-borde text-transparent'
                        }`}
                        aria-hidden
                      >
                        <Check size={13} />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-sm font-bold text-texto-fuerte">
                          {option.label}
                        </span>
                        <span className="mt-0.5 block font-mono text-[11px] leading-relaxed text-texto-suave">
                          {option.detail}
                        </span>
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        );
      })}

      {/* Barra fija: se acepta sin tener que bajar hasta el final del reto. */}
      {!sent && (
        <div className="fixed bottom-[calc(56px+env(safe-area-inset-bottom))] left-1/2 z-20 w-full max-w-md -translate-x-1/2 border-t border-borde bg-tarjeta px-4 pb-2 pt-2.5 shadow-[0_-4px_12px_rgba(15,23,42,0.10)]">
          <button
            type="button"
            disabled={!allPicked}
            onClick={accept}
            className="tap w-full rounded-xl bg-acierto px-4 py-3 text-sm font-extrabold text-[#052e22] transition active:scale-[0.98] disabled:opacity-40"
          >
            Aceptar diseño
          </button>
          <p className="mt-1 text-center text-[11px] font-semibold text-texto-suave">
            {allPicked
              ? 'Todo decidido. Comprueba tu diseño.'
              : `${decided} de ${total} decisiones elegidas`}
          </p>
        </div>
      )}
    </div>
  );
}
