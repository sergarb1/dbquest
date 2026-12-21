import { useMemo, useState } from 'react';
import { ArrowLeft, BookOpen, Check, Copy, ChevronRight, Flag } from 'lucide-react';
import { level7Cases } from '../../data/level7_cases';
import { useProgress } from '../../hooks/useProgress';
import { TokenClassifier, type TokenError } from './TokenClassifier';
import { CardinalityQuiz } from './CardinalityQuiz';
import { SuccessBanner } from '../SuccessBanner';
import { ErrorFeedbackModal } from '../ErrorFeedbackModal';
import type { FullCaseStep } from '../../types/dbquest';
import type { PlayerProps } from './Level1Player';

type Feedback =
  | { type: 'ok'; firstTime: boolean }
  | { type: 'ko'; chosenLabel: string; explanation: string };

/**
 * Nivel 7 — caso completo por pasos (entidades, cardinalidades y FK)
 * y al acabar muestra el DDL CREATE TABLE copiable.
 */
export function Level7Player({ projectId, onlyId, onExit, onOpenCheatsheet }: PlayerProps) {
  const { resolveChallenge } = useProgress();
  const list = useMemo(
    () =>
      level7Cases.filter(
        (c) => c.project === projectId && (!onlyId || c.id === onlyId),
      ),
    [projectId, onlyId],
  );

  const [caseIdx, setCaseIdx] = useState(0);
  const [stepIdx, setStepIdx] = useState(0);
  const [attempt, setAttempt] = useState(0);
  const [hadError, setHadError] = useState(false);
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [showDdl, setShowDdl] = useState(false);
  const [copied, setCopied] = useState(false);

  const activeCase = list[caseIdx];
  if (!activeCase) {
    return (
      <div className="p-6 text-center text-texto-medio">
        <p>¡Has terminado todos los casos! Eres un diseñador de BD de nivel boss.</p>
        <button type="button" onClick={onExit} className="tap mt-4 rounded-xl bg-acierto px-4 py-3 font-bold text-[#052e22]">
          Volver al mapa
        </button>
      </div>
    );
  }

  const step: FullCaseStep = activeCase.steps[stepIdx];
  const totalSteps = activeCase.steps.length;
  const isLast = stepIdx === totalSteps - 1;

  function registerError(chosenLabel: string, explanation: string) {
    if (!hadError) {
      resolveChallenge(activeCase.id, false);
      setHadError(true);
    }
    setFeedback({ type: 'ko', chosenLabel, explanation });
  }

  function registerSuccess() {
    const firstTime = resolveChallenge(activeCase.id, true);
    setFeedback({ type: 'ok', firstTime });
  }

  function nextCase() {
    if (caseIdx + 1 < list.length) {
      setCaseIdx(caseIdx + 1);
      setStepIdx(0);
      setHadError(false);
      setFeedback(null);
      setAttempt((a) => a + 1);
      setShowDdl(false);
      setCopied(false);
    } else {
      onExit();
    }
  }

  function onTokenEnd(err: TokenError | null) {
    if (err) {
      registerError(`${err.chosen} (“${err.tokenText}”)`, err.explanation);
    } else {
      // Avanza automáticamente al siguiente paso.
      if (!isLast) {
        window.setTimeout(() => {
          setStepIdx(stepIdx + 1);
          setAttempt((a) => a + 1);
        }, 400);
      }
    }
  }

  function onCardDone(correct: boolean, chosen: string) {
    if (!correct) {
      registerError(chosen, 'Repasa las dos preguntas: de ahí sale la cardinalidad exacta del modelo.');
      return;
    }
    if (!isLast) {
      window.setTimeout(() => {
        setStepIdx(stepIdx + 1);
        setAttempt((a) => a + 1);
      }, 400);
    }
  }

  function onFkAnswer(opt: { label: string; isCorrect: boolean; explanation: string }) {
    if (opt.isCorrect) {
      if (!isLast) {
        window.setTimeout(() => {
          setStepIdx(stepIdx + 1);
          setAttempt((a) => a + 1);
        }, 400);
      }
    } else {
      registerError(opt.label, opt.explanation);
    }
  }

  async function copyDdl() {
    try {
      await navigator.clipboard.writeText(activeCase.ddl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Sin permiso de portapapeles: seleccionamos el texto manualmente.
      setCopied(false);
    }
  }

  function finishFromSummary() {
    if (hadError) {
      registerError(
        'el caso completo',
        'Tuviste al menos un tropiezo por el camino. Pulsa reintentar y vuelve a recorrer los pasos sin fallos.',
      );
    } else {
      registerSuccess();
    }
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
          Caso {caseIdx + 1}/{list.length} · Paso {stepIdx + 1}/{totalSteps}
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
          style={{
            width: `${(((caseIdx * totalSteps + stepIdx + (feedback?.type === 'ok' ? 1 : 0)) / (list.length * totalSteps)) * 100).toFixed(1)}%`,
          }}
        />
      </div>

      <div className="px-4 pt-4">
        <span className="inline-block rounded-full bg-alerta/15 px-3 py-1 text-xs font-bold text-alerta">
          {activeCase.title}
        </span>
        <p className="mt-2 text-sm leading-relaxed text-texto-suave">{activeCase.description}</p>

        <div className="mt-3 rounded-2xl border border-borde bg-tarjeta2 p-3">
          <p className="text-xs font-bold uppercase tracking-wide text-texto-suave">
            {step.kind === 'intro'
              ? 'Introducción'
              : step.kind === 'entidad'
                ? 'Paso de entidades'
                : step.kind === 'cardinalidad'
                  ? 'Paso de cardinalidad'
                  : step.kind === 'fk'
                    ? 'Paso de clave ajena'
                    : 'Resultado final'}
          </p>
          <p className="mt-1.5 text-sm font-semibold leading-relaxed text-texto-fuerte">{step.text}</p>
        </div>

        {/* Contenido según tipo de paso */}
        {step.kind === 'intro' && (
          <button
            type="button"
            onClick={() => setStepIdx(stepIdx + 1)}
            className="tap mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-info px-4 py-3.5 text-sm font-extrabold text-slate-950 active:scale-[0.98]"
          >
            Empezar el caso
            <ChevronRight size={18} aria-hidden />
          </button>
        )}

        {step.kind === 'entidad' && step.tokens && (
          <div className="mt-4">
            <TokenClassifier
              key={`${activeCase.id}-${stepIdx}-${attempt}`}
              tokens={step.tokens.map((t) => ({
                text: t.text,
                role: t.role,
                explanation: step.explanation,
              }))}
              onRoundEnd={onTokenEnd}
            />
          </div>
        )}

        {step.kind === 'cardinalidad' && step.cardinality && (
          <div className="mt-4">
            <CardinalityQuiz
              key={`${activeCase.id}-${stepIdx}-${attempt}`}
              data={step.cardinality}
              onDone={onCardDone}
            />
          </div>
        )}

        {step.kind === 'fk' && step.fk && (
          <div className="mt-4 space-y-2.5">
            <h3 className="text-base font-extrabold text-texto-fuerte">{step.fk.question}</h3>
            {step.fk.options.map((opt) => (
              <button
                key={opt.label}
                type="button"
                onClick={() => onFkAnswer(opt)}
                className="tap w-full rounded-2xl border border-borde bg-tarjeta px-4 py-3.5 text-left text-sm font-bold text-texto-fuerte transition active:border-info active:scale-[0.99]"
              >
                {opt.label}
              </button>
            ))}
          </div>
        )}

        {step.kind === 'resumen' && (
          <div className="mt-4">
            <button
              type="button"
              onClick={() => setShowDdl(true)}
              className="tap flex w-full items-center justify-center gap-2 rounded-xl bg-acierto px-4 py-3.5 text-sm font-extrabold text-[#052e22] active:scale-[0.98]"
            >
              <Flag size={16} aria-hidden />
              Ver el DDL del caso
            </button>

            {showDdl && (
              <div className="mt-3">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-bold uppercase tracking-wide text-texto-suave">
                    CREATE TABLE completo
                  </p>
                  <button
                    type="button"
                    onClick={copyDdl}
                    className="tap flex items-center gap-1.5 rounded-lg border border-borde bg-tarjeta2 px-3 py-2 text-xs font-bold text-info"
                  >
                    {copied ? <Check size={14} aria-hidden /> : <Copy size={14} aria-hidden />}
                    {copied ? '¡Copiado!' : 'Copiar SQL'}
                  </button>
                </div>
                <pre className="mt-2 max-h-[45dvh] overflow-auto rounded-2xl border border-borde bg-[#0b1120] p-3 text-[11px] leading-relaxed text-emerald-300">
                  {activeCase.ddl}
                </pre>
                <button
                  type="button"
                  onClick={finishFromSummary}
                  className="tap mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-acierto px-4 py-3.5 text-sm font-extrabold text-[#052e22] active:scale-[0.98]"
                >
                  <Check size={16} aria-hidden />
                  ¡Caso completado!
                </button>
              </div>
            )}
          </div>
        )}

        {step.explanation && (step.kind === 'intro' || step.kind === 'resumen') && (
          <p className="mt-3 text-sm leading-relaxed text-texto-suave">{step.explanation}</p>
        )}
      </div>

      {feedback?.type === 'ok' && (
        <SuccessBanner
          challengeId={activeCase.id}
          explanation={`Caso “${activeCase.title}” superado. ${step.explanation || ''}`.trim()}
          firstTime={feedback.firstTime}
          onNext={nextCase}
          nextLabel={caseIdx + 1 < list.length ? 'Siguiente caso' : 'Terminar nivel 7'}
        />
      )}

      {feedback?.type === 'ko' && (
        <ErrorFeedbackModal
          challengeId={activeCase.id}
          chosenLabel={feedback.chosenLabel}
          explanation={feedback.explanation}
          onRetry={() => {
            setFeedback(null);
            setAttempt((a) => a + 1);
          }}
          onCheatsheet={onOpenCheatsheet}
          onClose={() => {
            setFeedback(null);
            setAttempt((a) => a + 1);
          }}
        />
      )}
    </div>
  );
}
