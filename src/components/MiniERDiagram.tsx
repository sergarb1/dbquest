interface Props {
  entityA: string;
  entityB: string;
  relationVerb: string;
  /** Etiqueta del extremo izquierdo: '1', 'N' o '?' */
  leftLabel?: string;
  /** Etiqueta del extremo derecho: '1', 'N' o '?' */
  rightLabel?: string;
  /** Cardinalidad resultante mostrada debajo (opcional). */
  result?: string;
}

/**
 * Diagrama ER minimal en SVG: dos entidades, relación en medio
 * y cardinalidades (1/N) en cada extremo. Sin drag & drop, solo lectura.
 */
export function MiniERDiagram({
  entityA,
  entityB,
  relationVerb,
  leftLabel = '?',
  rightLabel = '?',
  result,
}: Props) {
  const stroke = '#38bdf8';
  const boxFill = '#1e293b';
  const boxStroke = '#334155';

  return (
    <div className="rounded-2xl border border-borde bg-tarjeta p-3">
      <svg
        viewBox="0 0 360 150"
        className="w-full"
        role="img"
        aria-label={`Relación ${entityA} ${relationVerb} ${entityB}: ${leftLabel} a ${rightLabel}`}
      >
        {/* Línea izquierda */}
        <line x1="90" y1="60" x2="145" y2="60" stroke={stroke} strokeWidth="2" />
        {/* Línea derecha */}
        <line x1="215" y1="60" x2="270" y2="60" stroke={stroke} strokeWidth="2" />

        {/* Entidad A */}
        <rect x="8" y="38" width="82" height="44" rx="8" fill={boxFill} stroke={boxStroke} strokeWidth="2" />
        <text
          x="49"
          y="64"
          textAnchor="middle"
          fontSize="12"
          fontWeight="700"
          fill="#e2e8f0"
        >
          {truncate(entityA, 11)}
        </text>

        {/* Entidad B */}
        <rect x="270" y="38" width="82" height="44" rx="8" fill={boxFill} stroke={boxStroke} strokeWidth="2" />
        <text
          x="311"
          y="64"
          textAnchor="middle"
          fontSize="12"
          fontWeight="700"
          fill="#e2e8f0"
        >
          {truncate(entityB, 11)}
        </text>

        {/* Rombo de relación */}
        <polygon
          points="180,38 215,60 180,82 145,60"
          fill="#0f172a"
          stroke={stroke}
          strokeWidth="2"
        />
        <text x="180" y="64" textAnchor="middle" fontSize="9" fontWeight="700" fill="#7dd3fc">
          {truncate(relationVerb, 10)}
        </text>

        {/* Cardinalidades */}
        <circle cx="118" cy="60" r="12" fill="#111827" stroke="#10b981" strokeWidth="2" />
        <text x="118" y="65" textAnchor="middle" fontSize="13" fontWeight="800" fill="#10b981">
          {leftLabel}
        </text>

        <circle cx="242" cy="60" r="12" fill="#111827" stroke="#10b981" strokeWidth="2" />
        <text x="242" y="65" textAnchor="middle" fontSize="13" fontWeight="800" fill="#10b981">
          {rightLabel}
        </text>

        {/* Resultado */}
        <text x="180" y="125" textAnchor="middle" fontSize="14" fontWeight="800" fill="#f59e0b">
          {result ?? ''}
        </text>
      </svg>
    </div>
  );
}

function truncate(s: string, max: number): string {
  return s.length > max ? s.slice(0, max - 1) + '…' : s;
}
