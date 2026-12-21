import { X, BookOpen } from 'lucide-react';
import { cheatsheetFor } from '../data/cheatsheets';

interface Props {
  /** Nivel de la chuleta a mostrar. */
  levelId: number;
  onClose: () => void;
}

/**
 * Bottom-sheet con la chuleta rápida del tema actual.
 */
export function CheatsheetDrawer({ levelId, onClose }: Props) {
  const sheet = cheatsheetFor(levelId);

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/70">
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Chuleta rápida"
        className="max-h-[85dvh] w-full max-w-md overflow-y-auto rounded-t-3xl border border-borde bg-tarjeta shadow-2xl"
      >
        <div className="sticky top-0 flex items-center justify-between gap-2 border-b border-borde bg-tarjeta px-4 py-3">
          <p className="flex items-center gap-2 text-base font-extrabold text-texto-fuerte">
            <BookOpen size={18} className="text-info" aria-hidden />
            {sheet ? sheet.title : 'Chuleta'}
          </p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar chuleta"
            className="tap grid h-10 w-10 place-items-center rounded-xl border border-borde text-texto-medio"
          >
            <X size={18} />
          </button>
        </div>

        <div className="px-4 py-4">
          {sheet ? (
            <>
              <p className="mb-4 text-sm text-texto-suave">{sheet.subtitle}</p>
              <div className="space-y-4">
                {sheet.sections.map((sec) => (
                  <section key={sec.heading} className="rounded-2xl border border-borde bg-tarjeta2 p-3">
                    <h3 className="mb-2 text-sm font-extrabold text-info">{sec.heading}</h3>
                    <ul className="space-y-2">
                      {sec.items.map((item) => (
                        <li
                          key={item}
                          className="flex gap-2 text-sm leading-relaxed text-texto-medio"
                        >
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-acierto" aria-hidden />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </section>
                ))}
              </div>
            </>
          ) : (
            <p className="text-sm text-texto-suave">No hay chuleta para este nivel.</p>
          )}
        </div>
      </div>
    </div>
  );
}
