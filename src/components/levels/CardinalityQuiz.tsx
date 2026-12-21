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

const RESULT_OPTIONS: { value: CardinalityData['result']; title: string; hint: string }[] = [
  { value: '1:1', title: '1:1', hint: 'Uno a uno' },
  { value: '1:N', title: '1:N', hint: 'Uno a muchos' },
  { value: 'N:1', title: 'N:1', hint: 'Muchos a uno' },
  { value: 'N:M', title: 'N:M', hint: 'Muchos a muchos' },
];

/**
 * Quiz de tres pasos: dos preguntas Sí/No y la pregunta final de cardinalidad,
 * que hay que aceptar con el botón «Aceptar». El diagrama ER se dibuja en vivo.
 * leftLabel = cuántos A por cada B · rightLabel = cuántos B por cada A.
 */
export function CardinalityQuiz({ data, onDone }: Props) {
  const [ansA, setAnsA] = useState<boolean | null>(null);
  const [ansB, setAnsB] = useState<boolean | null>(null);
  const [pick, setPick] = useState<CardinalityData['result'] | null>(null);
  const [sent, setSent] = useState(false);

  function answerA(v: boolean) {
    if (ansA !== null) return;
    setAnsA(v);
  }

  function answerB(v: boolean) {
    if (ansB !== null) return;
    setAnsB(v);
  }

  function confirm() {
    if (sent || ansA === null || ansB === null || pick === null) return;
    setSent(true);
    const correct = ansA === data.ansAToB && ansB === data.ansBToA && pick === data.result;
    const chosen = `A→B: ${ansA ? 'Sí' : 'No'} · B→A: ${ansB ? 'Sí' : 'No'} · Cardinalidad: ${pick}`;
    window.setTimeout(() => onDone(correct, chosen), 500);
  }

  const left = ansB === null ? '?' : ansB ? 'N' : '1';
  const right = ansA === null ? '?' : ansA ? 'N' : '1';
  const bothAnswered = ansA !== null && ansB !== null;

  return (
    <div>
      <MiniERDiagram
        entityA={data.entityA}
        entityB={data.entityB}
        relationVerb={data.relationVerb}
        leftLabel={left}
        rightLabel={right}
      />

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

        <div
          className={`rounded-2xl border p-3 transition ${
            !bothAnswered
              ? 'border-borde bg-tarjeta2 opacity-50'
              : 'border-info/50 bg-info/10'
          }`}
        >
          <p className="text-xs font-bold uppercase tracking-wide text-texto-suave">
            Pregunta 3 · Cardinalidad
          </p>
          <p className="mt-1 text-sm font-semibold text-texto-fuerte">
            Entonces, la cardinalidad de {data.entityA} · {data.entityB} es…
          </p>
          <p className="mt-1 text-xs text-texto-suave">
            1ª cifra = {data.entityA} por cada {data.entityB} · 2ª cifra = {data.entityB} por
            cada {data.entityA}.
          </p>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {RESULT_OPTIONS.map((opt) => {
              const chosen = pick === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  disabled={!bothAnswered || sent}
                  onClick={() => setPick(opt.value)}
                  aria-pressed={chosen}
                  className={`tap rounded-xl border px-3 py-3 text-left transition active:scale-95 ${
                    chosen
                      ? 'border-info bg-info text-white'
                      : 'border-borde bg-tarjeta text-texto-fuerte active:border-info'
                  }`}
                >
                  <span className="block text-sm font-extrabold">{opt.title}</span>
                  <span className="block text-xs opacity-80">{opt.hint}</span>
                </button>
              );
            })}
          </div>
          <button
            type="button"
            disabled={!bothAnswered || pick === null || sent}
            onClick={confirm}
            className="tap mt-2 w-full rounded-xl bg-acierto px-4 py-3 text-sm font-extrabold text-[#052e22] transition active:scale-95 disabled:opacity-40"
          >
            Aceptar
          </button>
          {bothAnswered && pick !== null && (
            <p className="mt-2 text-center text-xs text-texto-suave">
              Revisa el diagrama de arriba: los extremos ya están puestos. Pulsa «Aceptar».
            </p>
          )}
        </div>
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
