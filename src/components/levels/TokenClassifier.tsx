import { useState } from 'react';
import type { TokenRole } from '../../types/dbquest';

export interface TokenItem {
  text: string;
  role: TokenRole;
  explanation?: string;
}

export interface TokenError {
  tokenText: string;
  chosen: string;
  explanation: string;
}

interface Props {
  tokens: TokenItem[];
  /** Se llama cuando todos los tokens están clasificados. */
  onRoundEnd: (firstError: TokenError | null) => void;
}

const roleLabels: Record<'entidad' | 'atributo' | 'ruido', string> = {
  entidad: 'Entidad',
  atributo: 'Atributo',
  ruido: 'Ruido',
};

/**
 * Clasificador táctil: tocar una palabra y elegir Entidad / Atributo / Ruido.
 * Se usa en el Nivel 1 y en los pasos de entidades del Nivel 6.
 */
export function TokenClassifier({ tokens, onRoundEnd }: Props) {
  const [marks, setMarks] = useState<Record<number, { chosen: TokenRole | null; ok: boolean }>>({});
  const [selected, setSelected] = useState<number | null>(null);
  const [firstError, setFirstError] = useState<TokenError | null>(null);

  const answeredCount = Object.keys(marks).length;
  const allDone = answeredCount === tokens.length;

  function answer(role: TokenRole) {
    if (selected === null) return;
    const token = tokens[selected];
    const ok = role === token.role;
    const prevFirst = firstError;
    const nextError =
      prevFirst ??
      (ok
        ? null
        : {
            tokenText: token.text,
            chosen: roleLabels[role as 'entidad' | 'atributo' | 'ruido'],
            explanation:
              token.explanation ?? 'Mira bien: eso no encaja en el modelo de datos.',
          });

    setMarks((m) => ({ ...m, [selected]: { chosen: role, ok } }));
    setSelected(null);
    setFirstError(nextError);

    if (Object.keys(marks).length + 1 === tokens.length) {
      // Pequeño delay para que se vea el último color.
      window.setTimeout(() => onRoundEnd(nextError), 450);
    }
  }

  function restart() {
    setMarks({});
    setSelected(null);
    setFirstError(null);
  }

  return (
    <div>
      <div className="mb-3 flex flex-wrap gap-2">
        {tokens.map((t, i) => {
          const mark = marks[i];
          const isSelected = selected === i;
          return (
            <button
              key={`${t.text}-${i}`}
              type="button"
              disabled={!!mark}
              onClick={() => setSelected(isSelected ? null : i)}
              className={`tap rounded-xl border px-3 py-2.5 text-left text-sm font-semibold transition ${
                mark?.ok
                  ? 'border-acierto/60 bg-acierto/15 text-acierto'
                  : mark && !mark.ok
                    ? 'border-error/60 bg-error/10 text-red-300'
                    : isSelected
                      ? 'border-info bg-info/15 text-sky-300'
                      : 'border-borde bg-tarjeta2 text-texto-medio active:border-info'
              }`}
            >
              {mark?.ok && '✅ '}
              {mark && !mark.ok && '❌ '}
              {t.text}
            </button>
          );
        })}
      </div>

      {selected !== null && (
        <div className="rounded-2xl border border-info/40 bg-info/10 p-3">
          <p className="mb-2 text-sm font-bold text-sky-300">
            ¿Qué es “{tokens[selected].text}”?
          </p>
          <div className="grid grid-cols-3 gap-2">
            {(['entidad', 'atributo', 'ruido'] as const).map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => answer(r)}
                className="tap rounded-xl border border-borde bg-tarjeta px-2 py-3 text-sm font-extrabold text-texto-fuerte active:scale-95 active:border-acierto"
              >
                {roleLabels[r]}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="mt-3 flex items-center justify-between text-xs font-semibold text-texto-suave">
        <span>
          {answeredCount} / {tokens.length} clasificados
        </span>
        {allDone && <span className="text-acierto">¡Reto terminado!</span>}
        {(answeredCount > 0 || firstError) && (
          <button type="button" onClick={restart} className="tap text-info underline">
            Limpiar
          </button>
        )}
      </div>

      {/* Feedback inline del último fallo/acerto */}
      {firstError && selected === null && answeredCount < tokens.length && (
        <p className="mt-3 rounded-xl bg-alerta/10 px-3 py-2 text-sm text-alerta">
          Ojo con “{firstError.tokenText}”: elegiste {firstError.chosen}. {firstError.explanation}
        </p>
      )}
    </div>
  );
}
