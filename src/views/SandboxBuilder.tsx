import { useEffect, useState } from 'react';
import { Plus, Trash2, Copy, Check, Table2, Pencil } from 'lucide-react';
import type { SandboxField, SandboxState, SandboxTable, SqlType } from '../types/dbquest';

const STORAGE_KEY = 'dbquest.sandbox.v1';
const sqlTypes: SqlType[] = ['INT', 'VARCHAR', 'DATE', 'DECIMAL', 'BOOLEAN'];

function loadSandbox(): SandboxState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as SandboxState;
      if (Array.isArray(parsed.tables)) return parsed;
    }
  } catch {
    // estado corrupto: empezamos de cero
  }
  return { tables: [] };
}

function genId(): string {
  return `t${Date.now().toString(36)}${Math.floor(Math.random() * 1000).toString(36)}`;
}

/** Genera el DDL real de las tablas del sandbox. */
function generateSql(tables: SandboxTable[]): string {
  if (tables.length === 0) return '-- Crea tu primera tabla para ver el SQL aquí.';
  return tables
    .map((t) => {
      const lines = t.fields.map((f) => {
        const parts = [f.name, f.type];
        if (f.pk) parts.push('PRIMARY KEY');
        if (f.notNull && !f.pk) parts.push('NOT NULL');
        if (f.unique && !f.pk) parts.push('UNIQUE');
        return `  ${parts.join(' ')}`;
      });
      const fks = t.fields
        .filter((f) => f.fkRef)
        .map(
          (f) =>
            `  CONSTRAINT fk_${t.name}_${f.name} FOREIGN KEY (${f.name}) REFERENCES ${f.fkRef!.table}(${f.fkRef!.column})`,
        );
      return `CREATE TABLE ${t.name} (\n${[...lines, ...fks].join(',\n')}\n);`;
    })
    .join('\n\n');
}

/**
 * Pestaña "Crear BD": constructor táctil de tablas con diagrama y SQL.
 */
export function SandboxBuilder() {
  const [state, setState] = useState<SandboxState>(() => loadSandbox());
  const [tab, setTab] = useState<'diagrama' | 'sql'>('diagrama');
  const [copied, setCopied] = useState(false);
  const [editingField, setEditingField] = useState<{ tableId: string; fieldId: string } | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // sin espacio: seguimos en memoria
    }
  }, [state]);

  function addTable() {
    const name = window.prompt('Nombre de la nueva tabla (ej. EMPLEADOS):');
    if (!name) return;
    const clean = name.trim().toUpperCase().replace(/\s+/g, '_');
    if (state.tables.some((t) => t.name === clean)) {
      window.alert('Ya existe una tabla con ese nombre.');
      return;
    }
    setState((s) => ({
      ...s,
      tables: [
        ...s.tables,
        {
          id: genId(),
          name: clean,
          fields: [{ id: genId(), name: 'id', type: 'INT', pk: true, notNull: true, unique: false }],
        },
      ],
    }));
  }

  function removeTable(tableId: string) {
    if (!window.confirm('¿Eliminar esta tabla y sus campos?')) return;
    setState((s) => ({ ...s, tables: s.tables.filter((t) => t.id !== tableId) }));
  }

  function addField(tableId: string) {
    const name = window.prompt('Nombre del campo (ej. nombre):');
    if (!name) return;
    const clean = name.trim().toLowerCase().replace(/\s+/g, '_');
    setState((s) => ({
      ...s,
      tables: s.tables.map((t) =>
        t.id === tableId
          ? {
              ...t,
              fields: [
                ...t.fields,
                {
                  id: genId(),
                  name: clean,
                  type: 'VARCHAR',
                  pk: false,
                  notNull: false,
                  unique: false,
                },
              ],
            }
          : t,
      ),
    }));
  }

  function updateField(tableId: string, fieldId: string, patch: Partial<SandboxField>) {
    setState((s) => ({
      ...s,
      tables: s.tables.map((t) =>
        t.id === tableId
          ? {
              ...t,
              fields: t.fields.map((f) => (f.id === fieldId ? { ...f, ...patch } : f)),
            }
          : t,
      ),
    }));
  }

  function removeField(tableId: string, fieldId: string) {
    setState((s) => ({
      ...s,
      tables: s.tables.map((t) =>
        t.id === tableId ? { ...t, fields: t.fields.filter((f) => f.id !== fieldId) } : t,
      ),
    }));
  }

  async function copySql() {
    try {
      await navigator.clipboard.writeText(generateSql(state.tables));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  const sql = generateSql(state.tables);

  return (
    <div className="px-4 pt-4 pb-28">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h1 className="text-xl font-extrabold text-texto-fuerte">Crear BD</h1>
          <p className="text-sm text-texto-suave">Diseña tus tablas con toques</p>
        </div>
        <button
          type="button"
          onClick={addTable}
          className="tap flex items-center gap-1.5 rounded-xl bg-acierto px-3.5 py-3 text-sm font-extrabold text-[#052e22] active:scale-95"
        >
          <Plus size={16} aria-hidden />
          Nueva Tabla
        </button>
      </div>

      {/* Pestañas internas */}
      <div className="mt-4 grid grid-cols-2 rounded-xl border border-borde bg-tarjeta2 p-1">
        {(['diagrama', 'sql'] as const).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTab(t)}
            className={`tap rounded-lg px-3 py-2.5 text-sm font-extrabold transition ${
              tab === t ? 'bg-info text-slate-950' : 'text-texto-suave'
            }`}
          >
            {t === 'diagrama' ? 'Diagrama' : 'SQL (DDL)'}
          </button>
        ))}
      </div>

      {state.tables.length === 0 && (
        <div className="mt-6 rounded-2xl border border-dashed border-borde bg-tarjeta2 p-6 text-center">
          <Table2 size={28} className="mx-auto text-texto-tenue" aria-hidden />
          <p className="mt-2 text-sm font-bold text-texto-medio">Aún no hay tablas</p>
          <p className="mt-1 text-xs text-texto-tenue">
            Pulsa “Nueva Tabla” y empieza a modelar. Todo se guarda solo en tu móvil.
          </p>
        </div>
      )}

      {tab === 'diagrama' && state.tables.length > 0 && (
        <div className="mt-4 space-y-4">
          {/* Líneas FK en SVG */}
          <div className="overflow-x-auto rounded-2xl border border-borde bg-tarjeta2 p-3">
            <svg
              viewBox={`0 0 320 ${Math.max(60, state.tables.length * 100 + 20)}`}
              className="w-full min-w-[280px]"
              role="img"
              aria-label="Diagrama de tablas y relaciones FK"
            >
              <defs>
                <marker
                  id="arrow"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 0 L 10 5 L 0 10 z" fill="#38bdf8" />
                </marker>
              </defs>
              {state.tables.map((t, i) => {
                const y = 10 + i * 100;
                return (
                  <g key={t.id}>
                    <rect x="24" y={y} width="286" height="70" rx="10" fill="#1e293b" stroke="#334155" strokeWidth="2" />
                    <text x="36" y={y + 22} fontSize="13" fontWeight="800" fill="#38bdf8">
                      {t.name}
                    </text>
                    <text x="36" y={y + 42} fontSize="10" fill="#94a3b8">
                      {t.fields.map((f) => f.name).join(', ') || 'sin campos'}
                    </text>
                    <text x="36" y={y + 60} fontSize="9" fill="#64748b">
                      {t.fields.filter((f) => f.pk).length} PK ·{' '}
                      {t.fields.filter((f) => f.fkRef).length} FK
                    </text>
                  </g>
                );
              })}
              {/* Conexiones FK */}
              {state.tables.flatMap((t, si) =>
                t.fields
                  .filter((f) => f.fkRef)
                  .map((f) => {
                    const ti = state.tables.findIndex((x) => x.name === f.fkRef!.table);
                    if (ti < 0 || ti === si) return null;
                    const y1 = 10 + si * 100 + 35;
                    const y2 = 10 + ti * 100 + 35;
                    const midY = (y1 + y2) / 2;
                    return (
                      <path
                        key={`${t.id}-${f.id}`}
                        d={`M 24 ${y1} C 6 ${y1}, 6 ${midY}, 6 ${midY} S 6 ${y2}, 24 ${y2}`}
                        fill="none"
                        stroke="#38bdf8"
                        strokeWidth="2"
                        markerEnd="url(#arrow)"
                      />
                    );
                  }),
              )}
            </svg>
          </div>

          {/* Tarjetas de tabla editables */}
          {state.tables.map((t) => (
            <div key={t.id} className="rounded-2xl border border-borde bg-tarjeta">
              <div className="flex items-center justify-between border-b border-borde px-3 py-2.5">
                <p className="font-mono text-sm font-extrabold text-info">{t.name}</p>
                <div className="flex gap-1">
                  <button
                    type="button"
                    onClick={() => addField(t.id)}
                    aria-label={`Añadir campo a ${t.name}`}
                    className="tap grid h-10 w-10 place-items-center rounded-lg border border-borde text-acierto"
                  >
                    <Plus size={16} />
                  </button>
                  <button
                    type="button"
                    onClick={() => removeTable(t.id)}
                    aria-label={`Eliminar tabla ${t.name}`}
                    className="tap grid h-10 w-10 place-items-center rounded-lg border border-borde text-error"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>

              <ul className="divide-y divide-borde/60">
                {t.fields.map((f) => {
                  const isEditing = editingField?.tableId === t.id && editingField.fieldId === f.id;
                  return (
                    <li key={f.id} className="px-3 py-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <div className="min-w-0">
                          <p className="truncate font-mono text-xs font-bold text-texto-medio">
                            {f.name}
                            {f.pk && <span className="ml-1.5 rounded bg-alerta/20 px-1 text-[10px] text-alerta">PK</span>}
                            {f.notNull && !f.pk && (
                              <span className="ml-1 rounded bg-info/15 px-1 text-[10px] text-info">NN</span>
                            )}
                            {f.unique && !f.pk && (
                              <span className="ml-1 rounded bg-acierto/15 px-1 text-[10px] text-acierto">UQ</span>
                            )}
                          </p>
                          <p className="mt-0.5 font-mono text-[10px] text-texto-tenue">
                            {f.type}
                            {f.fkRef ? ` → ${f.fkRef.table}.${f.fkRef.column}` : ''}
                          </p>
                        </div>
                        <div className="flex shrink-0 gap-1">
                          <button
                            type="button"
                            onClick={() =>
                              setEditingField(isEditing ? null : { tableId: t.id, fieldId: f.id })
                            }
                            aria-label="Editar campo"
                            className="tap grid h-9 w-9 place-items-center rounded-lg border border-borde text-texto-medio"
                          >
                            <Pencil size={14} />
                          </button>
                          <button
                            type="button"
                            onClick={() => removeField(t.id, f.id)}
                            aria-label="Eliminar campo"
                            className="tap grid h-9 w-9 place-items-center rounded-lg border border-borde text-error"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </div>

                      {isEditing && (
                        <div className="mt-2 rounded-xl border border-borde bg-tarjeta2 p-2.5">
                          <label className="block text-[11px] font-bold text-texto-suave">
                            Nombre
                            <input
                              value={f.name}
                              onChange={(e) => updateField(t.id, f.id, { name: e.target.value })}
                              className="tap mt-1 w-full rounded-lg border border-borde bg-tarjeta px-2.5 py-2 font-mono text-xs text-texto-fuerte"
                            />
                          </label>
                          <label className="mt-2 block text-[11px] font-bold text-texto-suave">
                            Tipo
                            <select
                              value={f.type}
                              onChange={(e) =>
                                updateField(t.id, f.id, { type: e.target.value as SqlType })
                              }
                              className="tap mt-1 w-full rounded-lg border border-borde bg-tarjeta px-2.5 py-2 text-xs text-texto-fuerte"
                            >
                              {sqlTypes.map((ty) => (
                                <option key={ty} value={ty}>
                                  {ty}
                                </option>
                              ))}
                            </select>
                          </label>

                          <div className="mt-2 flex flex-wrap gap-3">
                            {(
                              [
                                ['pk', 'PK'],
                                ['notNull', 'NOT NULL'],
                                ['unique', 'UNIQUE'],
                              ] as const
                            ).map(([key, label]) => (
                              <label key={key} className="flex items-center gap-1.5 text-[11px] font-bold text-texto-medio">
                                <input
                                  type="checkbox"
                                  checked={f[key]}
                                  onChange={(e) => updateField(t.id, f.id, { [key]: e.target.checked })}
                                  className="h-4 w-4 accent-emerald-500"
                                />
                                {label}
                              </label>
                            ))}
                          </div>

                          <label className="mt-2 block text-[11px] font-bold text-texto-suave">
                            FK → tabla.columna
                            <select
                              value={f.fkRef ? `${f.fkRef.table}.${f.fkRef.column}` : ''}
                              onChange={(e) => {
                                const v = e.target.value;
                                if (!v) {
                                  updateField(t.id, f.id, { fkRef: undefined });
                                  return;
                                }
                                const [table, column] = v.split('.');
                                updateField(t.id, f.id, { fkRef: { table, column } });
                              }}
                              className="tap mt-1 w-full rounded-lg border border-borde bg-tarjeta px-2.5 py-2 text-xs text-texto-fuerte"
                            >
                              <option value="">(sin FK)</option>
                              {state.tables
                                .flatMap((ot) =>
                                  ot.fields
                                    .filter((of) => of.pk)
                                    .map((of) => `${ot.name}.${of.name}`),
                                )
                                .map((ref) => (
                                  <option key={ref} value={ref}>
                                    {ref}
                                  </option>
                                ))}
                            </select>
                          </label>
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      )}

      {tab === 'sql' && (
        <div className="mt-4">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-bold uppercase tracking-wide text-texto-suave">
              CREATE TABLE generado
            </p>
            <button
              type="button"
              onClick={copySql}
              className="tap flex items-center gap-1.5 rounded-lg border border-borde bg-tarjeta2 px-3 py-2 text-xs font-bold text-info"
            >
              {copied ? <Check size={14} aria-hidden /> : <Copy size={14} aria-hidden />}
              {copied ? '¡Copiado!' : 'Copiar SQL'}
            </button>
          </div>
          <pre className="mt-2 max-h-[55dvh] overflow-auto rounded-2xl border border-borde bg-[#0b1120] p-3 text-[11px] leading-relaxed text-emerald-300">
            {sql}
          </pre>
        </div>
      )}
    </div>
  );
}
