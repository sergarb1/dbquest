import { useMemo, useState } from 'react';
import { ArrowLeft, BookOpen, ScanSearch } from 'lucide-react';
import { level5Challenges } from '../../data/level5_normalization';
import { nfLabels } from '../../data/cheatsheets';
import { useProgress } from '../../hooks/useProgress';
import { SuccessBanner } from '../SuccessBanner';
import { ErrorFeedbackModal } from '../ErrorFeedbackModal';
import type { NormalForm } from '../../types/dbquest';
import type { PlayerProps } from './Level1Player';

type Feedback =
  | { type: 'ok'; firstTime: boolean }
  | { type: 'ko'; phase: 'col' | 'nf'; chosenLabel: string; explanation: string };

const nfOptions: NormalForm[] = ['1FN', '2FN', '3FN'];

/**
 * Nivel 5 — tabla desastre: tocar la columna rota y elegir 1FN / 2FN / 3FN.
 */
export function Level5Player({ projectId, onlyId, onExit, onOpenCheatsheet }: PlayerProps) {
  const { resolveChallenge } = useProgress();
  const list = useMemo(
    () =>
      level5Challenges.filter(
        (c) => c.project === projectId && (!onlyId || c.id === onlyId),
      ),
    [projectId, onlyId],
  );

  const [idx, setIdx] = useState(0);
  const [pickedCol, setPickedCol] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<Feedback | null>(null);

  const challenge = list[idx];
  if (!challenge) {
    return (
      <div className="p-6 text-center text-texto-medio">
        <p>¡Desastres cazados! Tu BD está normalizada y feliz.</p>
        <button type="button" onClick={onExit} className="tap mt-4 rounded-xl bg-acierto px-4 py-3 font-bold text-[#052e22]">
          Volver al mapa
        </button>
      </div>
    );
  }

  function fail(phase: 'col' | 'nf', chosenLabel: string, explanation: string) {
    resolveChallenge(challenge.id, false);
    setFeedback({ type: 'ko', phase, chosenLabel, explanation });
  }

  function pickColumn(ci: number) {
    if (feedback || pickedCol !== null) return;
    if (ci === challenge.problemColIndex) {
      setPickedCol(ci);
    } else {
      fail(
        'col',
        `columna “${challenge.columns[ci]}”`,
        `Esa columna no es el problema real. Fíjate en los datos: ¿hay varias piezas en una celda, columnas que dependen de solo parte de la PK o datos de otra tabla metidos aquí? La columna sospechosa es “${challenge.columns[challenge.problemColIndex]}”.`,
      );
    }
  }

  function pickNf(nf: NormalForm) {
    if (feedback) return;
    if (nf === challenge.brokenNF) {
      const firstTime = resolveChallenge(challenge.id, true);
      setFeedback({ type: 'ok', firstTime });
    } else {
      const chosen = nfLabels[nf];
      fail(
        'nf',
        chosen,
        nf === '1FN' && challenge.brokenNF !== '1FN'
          ? `No es 1FN: los valores ya son atómicos (una pieza por celda). Lo que falta es decidir si depende de la PK completa o de otra tabla: el fallo es ${challenge.brokenNF}.`
          : nf === '2FN' && challenge.brokenNF !== '2FN'
            ? `Tampoco es 2FN: ${challenge.brokenNF === '1FN' ? 'primero hay que arreglar valores que no son atómicos (1FN)' : 'no hay PK compuesta con dependencias parciales; el problema es transitividad → 3FN'}.`
            : `Casi: el desastre real es ${challenge.brokenNF}. ${challenge.explanation}`,
      );
    }
  }

  function next() {
    if (idx + 1 < list.length) {
      setIdx(idx + 1);
      setPickedCol(null);
      setFeedback(null);
    } else {
      onExit();
    }
  }

  function retry() {
    setFeedback(null);
    setPickedCol(null);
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
          <ScanSearch size={20} className="mt-0.5 shrink-0 text-error" aria-hidden />
          Paso 1: toca la columna que está rota
        </h2>

        <div className="mt-3 overflow-x-auto rounded-2xl border border-borde bg-tarjeta2">
          <table className="w-full min-w-[480px] border-collapse text-sm">
            <thead>
              <tr className="border-b border-borde">
                {challenge.columns.map((c, ci) => (
                  <th key={c} className="p-0">
                    <button
                      type="button"
                      onClick={() => pickColumn(ci)}
                      disabled={pickedCol !== null || feedback !== null}
                      className={`w-full px-3 py-2.5 text-left font-mono text-xs font-bold transition ${
                        pickedCol === ci
                          ? 'bg-acierto/20 text-acierto'
                          : 'text-info hover:bg-info/10'
                      }`}
                    >
                      {c}
                    </button>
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
                      className={`px-3 py-2 font-mono text-xs ${
                        pickedCol === ci
                          ? 'bg-acierto/10 text-acierto'
                          : 'text-texto-medio'
                      }`}
                    >
                      {cell || '—'}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {pickedCol !== null && (
          <>
            <h2 className="mt-5 text-lg font-extrabold leading-snug text-texto-fuerte">
              Paso 2: ¿qué forma normal rompe esa columna?
            </h2>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {nfOptions.map((nf) => (
                <button
                  key={nf}
                  type="button"
                  onClick={() => pickNf(nf)}
                  disabled={feedback !== null}
                  className="tap rounded-2xl border border-borde bg-tarjeta px-2 py-4 text-sm font-extrabold text-texto-fuerte active:border-info active:scale-95"
                >
                  {nf}
                </button>
              ))}
            </div>
          </>
        )}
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
          kind={{ nf: challenge.brokenNF }}
          chosenLabel={feedback.chosenLabel}
          explanation={feedback.explanation}
          onRetry={retry}
          onCheatsheet={onOpenCheatsheet}
          onClose={retry}
        />
      )}

      {/* Tablas corregidas tras acertar */}
      {feedback?.type === 'ok' && (
        <div className="mx-4 mt-4 rounded-2xl border border-acierto/40 bg-acierto/5 p-3">
          <p className="mb-2 text-xs font-bold uppercase tracking-wide text-acierto">
            Así quedaría dividida
          </p>
          <div className="space-y-2">
            {challenge.fixedTables.map((t) => (
              <div key={t.name} className="rounded-xl border border-borde bg-tarjeta p-2.5">
                <p className="mb-1 font-mono text-xs font-bold text-info">{t.name}</p>
                <p className="font-mono text-[11px] leading-relaxed text-texto-medio">
                  {t.cols.join(' · ')}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
