// Tipos centrales de dbQuest.
// Todos los ejercicios, el progreso y el sandbox usan estas interfaces.

/** Estado global guardado en localStorage (clave: dbquest.progress.v1). */
export interface ProgressState {
  /** Puntos acumulados (+10 por acierto la primera vez). */
  points: number;
  /** Días seguidos de actividad. */
  streakDays: number;
  /** Último día de actividad en formato YYYY-MM-DD. */
  lastActiveDate: string;
  /** IDs de ejercicios superados. */
  completedIds: string[];
  /** IDs de ejercicios fallados pendientes de repaso. */
  mistakeIds: string[];
  /** Modo profesor: desbloquea todos los niveles. */
  unlockAll: boolean;
  /** Tema oscuro por defecto; false = tema claro. */
  darkMode: boolean;
}

/** Metadatos de cada nivel del mapa de aprendizaje. */
export interface LevelMeta {
  /** 1..6 */
  id: number;
  title: string;
  subtitle: string;
  /** Número total de retos del nivel. */
  total: number;
  /** Nivel que debe completarse al 100% para desbloquear este. */
  requiredLevelId?: number;
}

export type TokenRole = 'entidad' | 'atributo' | 'ruido' | 'texto';

/** Nivel 1 — ¿Entidad, Atributo o Ruido? */
export interface EntityChallenge {
  id: string;
  scenario: string;
  sentence: string;
  tokens: {
    text: string;
    role: TokenRole;
    explanation?: string;
  }[];
}

export interface PkOption {
  label: string;
  cols: string[];
  isCorrect: boolean;
  explanation: string;
}

/** Nivel 2 — Elige la Clave Primaria (PK). */
export interface PkChallenge {
  id: string;
  scenario: string;
  tableName: string;
  columns: string[];
  rows: string[][];
  options: PkOption[];
}

export type Cardinality = '1:1' | '1:N' | 'N:1' | 'N:M';

/** Nivel 3 — Cardinalidades con dos preguntas Sí/No. */
export interface CardinalityChallenge {
  id: string;
  scenario: string;
  entityA: string;
  entityB: string;
  relationVerb: string;
  /** "¿Un/a [A] puede ...?" */
  qAToB: string;
  ansAToB: boolean;
  qBToA: string;
  ansBToA: boolean;
  result: Cardinality;
  explanation: string;
  wrongExplanation: string;
}

export interface FkOption {
  id: string;
  label: string;
  isCorrect: boolean;
  wrongTitle?: string;
  wrongExplanation?: string;
  badTablePreview?: { name: string; cols: string[] };
}

/** Nivel 4 — ¿Dónde va la FK o qué tabla intermedia creamos? */
export interface FkChallenge {
  id: string;
  scenario: string;
  description: string;
  entityA: string;
  entityB: string;
  relationVerb: string;
  cardinality: Cardinality;
  question: string;
  options: FkOption[];
  successExplanation: string;
}

export type NormalForm = '1FN' | '2FN' | '3FN';

/** Nivel 5 — Caza el desastre de normalización. */
export interface NormalizationChallenge {
  id: string;
  scenario: string;
  tableName: string;
  columns: string[];
  rows: string[][];
  /** Índice de la columna que contiene el problema. */
  problemColIndex: number;
  brokenNF: NormalForm;
  explanation: string;
  fixedTables: { name: string; cols: string[] }[];
}

export type FullCaseStepKind =
  | 'entidad'
  | 'cardinalidad'
  | 'fk'
  | 'intro'
  | 'resumen';

/** Paso guiado de un caso completo (Nivel 6). */
export interface FullCaseStep {
  kind: FullCaseStepKind;
  /** Texto narrativo del paso. */
  text: string;
  /** Para kind 'entidad': tokens a clasificar. */
  tokens?: { text: string; role: TokenRole }[];
  /** Para kind 'cardinalidad'. */
  cardinality?: {
    entityA: string;
    entityB: string;
    relationVerb: string;
    qAToB: string;
    ansAToB: boolean;
    qBToA: string;
    ansBToA: boolean;
    result: Cardinality;
  };
  /** Para kind 'fk'. */
  fk?: {
    question: string;
    options: { label: string; isCorrect: boolean; explanation: string }[];
  };
  explanation: string;
}

/** Nivel 6 — Caso completo de principio a fin + DDL. */
export interface FullCase {
  id: string;
  title: string;
  description: string;
  steps: FullCaseStep[];
  ddl: string;
}

/** Un reto de cualquier nivel, para listados y reintentos. */
export type AnyChallenge =
  | EntityChallenge
  | PkChallenge
  | CardinalityChallenge
  | FkChallenge
  | NormalizationChallenge
  | FullCase;

/** Tipos de columna del sandbox. */
export type SqlType = 'INT' | 'VARCHAR' | 'DATE' | 'DECIMAL' | 'BOOLEAN';

/** Campo de una tabla del constructor táctil. */
export interface SandboxField {
  id: string;
  name: string;
  type: SqlType;
  pk: boolean;
  notNull: boolean;
  unique: boolean;
  /** Referencia FK opcional: tabla.columna */
  fkRef?: { table: string; column: string };
}

/** Tabla del constructor táctil (pestña "Crear BD"). */
export interface SandboxTable {
  id: string;
  name: string;
  fields: SandboxField[];
}

/** Estado completo del sandbox (localStorage: dbquest.sandbox.v1). */
export interface SandboxState {
  tables: SandboxTable[];
}

/** Pestañas principales de la aplicación. */
export type TabId = 'mapa' | 'crear' | 'fallos' | 'chuleta';
