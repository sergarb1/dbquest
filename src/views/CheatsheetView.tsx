import { useState } from 'react';
import { ChevronDown, BookOpen } from 'lucide-react';
import { cheatsheets } from '../data/cheatsheets';

/**
 * Pestaña "Chuleta": índice navegable de todas las chuletas.
 */
export function CheatsheetView() {
  const [openId, setOpenId] = useState<number | null>(1);

  return (
    <div className="px-4 pt-4 pb-28">
      <h1 className="text-xl font-extrabold text-texto-fuerte">Chuleta</h1>
      <p className="mt-1 text-sm text-texto-suave">
        Resumen exprés de cada nivel. Pasa el examen sin copiar... bueno, casi. 😉
      </p>

      <div className="mt-4 space-y-3">
        {cheatsheets.map((sheet) => {
          const open = openId === sheet.levelId;
          return (
            <div key={sheet.levelId} className="overflow-hidden rounded-2xl border border-borde bg-tarjeta">
              <button
                type="button"
                onClick={() => setOpenId(open ? null : sheet.levelId)}
                aria-expanded={open}
                className="tap flex w-full items-center gap-3 px-4 py-3.5 text-left"
              >
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-info/15 text-info">
                  <BookOpen size={18} aria-hidden />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[11px] font-bold uppercase tracking-wide text-texto-tenue">
                    Nivel {sheet.levelId}
                  </span>
                  <span className="block text-sm font-extrabold text-texto-fuerte">{sheet.title}</span>
                </span>
                <ChevronDown
                  size={18}
                  className={`shrink-0 text-texto-suave transition ${open ? 'rotate-180' : ''}`}
                  aria-hidden
                />
              </button>

              {open && (
                <div className="border-t border-borde px-4 py-3">
                  <p className="mb-3 text-xs text-texto-suave">{sheet.subtitle}</p>
                  <div className="space-y-3">
                    {sheet.sections.map((sec) => (
                      <section key={sec.heading} className="rounded-xl border border-borde bg-tarjeta2 p-3">
                        <h3 className="mb-2 text-sm font-extrabold text-info">{sec.heading}</h3>
                        <ul className="space-y-1.5">
                          {sec.items.map((item) => (
                            <li key={item} className="flex gap-2 text-xs leading-relaxed text-texto-medio">
                              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-acierto" aria-hidden />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </section>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
