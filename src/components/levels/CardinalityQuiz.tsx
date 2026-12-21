import { useState } from 'react';
import { MiniERDiagram } from '../MiniERDiagram';

export interface CardinalityData {
  entityA: string;
  entityB: string;
  relationVerb: string;
  qAToB: string;
  ansAToB: boolean;
  qBToA: string;
  ansBToA: boolean;
  result: '1:1' | '1:N' | 'N:1' | 'N:M';
}

interface Props {
  data: CardinalityData;
  /** Se llama al responder las dos preguntas. */
  onDone: (correct: boolean, chosenSummary: string) => void;
}

function expectedLabels(result: CardinalityData['result']): { left: string; right: string } {
  switch (result) {
    case '1:1':
      return { left: '1', right: '1' };
    case '1:N':
      return { left: '1', right: 'N' };
    case 'N:1':
      return { left: 'N', right: '1' };
    case 'N:M':
      return { left: 'N', right: 'N' };
  }
}

/**
 * Quiz de dos preguntas Sí/No que dibuja el diagrama ER en tiempo real.
 * leftLabel = cuántos A por cada B · rightLabel = cuántos B por cada A.
 */
export function CardinalityQuiz({ data, onDone }: Props) {
  const [ansA, setAnsA] = useState<boolean | null>(null);
  const [ansB, setAnsB] = useState<boolean | null>(null);

  function answerA(v: boolean) {
    if (ansA !== null) return;
    setAnsA(v);
    if (ansB !== null) finish(v, ansB);
  }

  function answerB(v: boolean) {
    if (ansB !== null) return;
    setAnsB(v);
    if (ansA !== null) finish(ansA, v);
  }

  function finish(a: boolean, b: boolean) {
    const correct = a === data.ansAToB && b === data.ansBToA;
    const chosen = `A→B: ${a ? 'Sí' : 'No'} · B→A: ${b ? 'Sí' : 'No'}`;
    window.setTimeout(() => onDone(correct, chosen), 700);
  }

  const exp = expectedLabels(data.result);
  const left = ansB === null ? '?' : ansB ? 'N' : '1';
  const right = ansA === null ? '?' : ansA ? 'N' : '1';
  const showResult = ansA !== null && ansB !== null;

  return (
    <div>
      <MiniERDiagram
        entityA={data.entityA}
        entityB={data.entityB}
        relationVerb={data.relationVerb}
        leftLabel={left}
        rightLabel={right}
        result={showResult ? `${data.result}` : undefined}
      />
      {showResult && (
        <p className="mt-1 text-center text-xs text-texto-suave">
          Esperado en el modelo: {exp.left} … {exp.right} ({data.result})
        </p>
      )}

      <div className="mt-4 space-y-3">
        <QuestionCard
          label="Pregunta 1 · A → B"
          question={data.qAToB}
          answered={ansA}
          onAnswer={answerA}
        />
        <QuestionCard
          label="Pregunta 2 · B → A"
          question={data.qBToA}
          answered={ansB}
          onAnswer={answerB}
          disabled={ansA === null}
        />
      </div>
    </div>
  );
}

function QuestionCard({
  label,
  question,
  answered,
  onAnswer,
  disabled = false,
}: {
  label: string;
  question: string;
  answered: boolean | null;
  onAnswer: (v: boolean) => void;
  disabled?: boolean;
}) {
  return (
    <div
      className={`rounded-2xl border p-3 transition ${
        answered !== null
          ? 'border-acierto/50 bg-acierto/10'
          : disabled
            ? 'border-borde bg-tarjeta2 opacity-50'
            : 'border-borde bg-tarjeta2'
      }`}
    >
      <p className="text-xs font-bold uppercase tracking-wide text-texto-suave">{label}</p>
      <p className="mt-1 text-sm font-semibold text-texto-fuerte">{question}</p>
      <div className="mt-2 grid grid-cols-2 gap-2">
        {[true, false].map((v) => {
          const text = v ? 'Sí' : 'No';
          const chosen = answered === v;
          return (
            <button
              key={text}
              type="button"
              disabled={answered !== null || disabled}
              onClick={() => onAnswer(v)}
              className={`tap rounded-xl border px-3 py-3 text-sm font-extrabold transition active:scale-95 ${
                chosen
                  ? 'border-acierto bg-acierto text-[#052e22]'
                  : 'border-borde bg-tarjeta text-texto-fuerte active:border-info'
              }`}
            >
              {text}
            </button>
          );
        })}
      </div>
    </div>
  );
}
