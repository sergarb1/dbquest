// Tipos centrales de dbQuest.
// Todos los ejercicios, el progreso y el sandbox usan estas interfaces.

/** Los cuatro proyectos temáticos de la app. */
export type ProjectId = 'rrhh' | 'salud' | 'ecommerce' | 'educacion';

/** Metadatos de cada proyecto temático. */
export interface ProjectMeta {
  id: ProjectId;
  title: string;
  subtitle: string;
  /** Icono lucide asociado al proyecto. */
  icon: 'users' | 'heart-pulse' | 'shopping-bag' | 'graduation-cap';
  description: string;
}

/** Progreso de un proyecto concreto. */
export interface ProjectProgress {
  /** IDs de retos superados en el proyecto. */
  completedIds: string[];
  /** IDs de retos fallados pendientes de repaso en el proyecto. */
  mistakeIds: string[];
}

/** Estado global guardado en localStorage (clave: dbquest.progress.v2). */
export interface ProgressState {
  /** Puntos acumulados (+10 por acierto la primera vez). */
  points: number;
  /** Días seguidos de actividad. */
  streakDays: number;
  /** Último día de actividad en formato YYYY-MM-DD. */
  lastActiveDate: string;
  /** Progreso separado por proyecto. */
  projects: Record<ProjectId, ProjectProgress>;
  /** Último proyecto abierto, para retomar donde lo dejaste. */
  lastProjectId?: ProjectId;
  /** Tema oscuro por defecto; false = tema claro. */
  darkMode: boolean;
}

/** Metadatos de cada nivel pedagógico (común a los cuatro proyectos). */
export interface LevelMeta {
  /** 1..7 */
  id: number;
  title: string;
  subtitle: string;
}

export type TokenRole = 'entidad' | 'atributo' | 'ruido' | 'texto';

/** Nivel 1 — ¿Entidad, Atributo o Ruido? */
export interface EntityChallenge {
  id: string;
  project: ProjectId;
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
  project: ProjectId;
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
  project: ProjectId;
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
  project: ProjectId;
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
  project: ProjectId;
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

/** Una de las dos opciones de una decisión de diseño (Nivel 6). */
export interface DesignOption {
  /** Qué harías con el modelo, en una frase corta. */
  label: string;
  /** Cómo quedaría la tabla, en lenguaje llano. */
  detail: string;
  isCorrect: boolean;
  /** Por qué esa opción está bien o mal. */
  explanation: string;
}

/** Una decisión con dos caminos posibles (Nivel 6). */
export interface DesignDecision {
  question: string;
  options: [DesignOption, DesignOption];
}

/** Nivel 6 — Decide las tablas: varias decisiones de diseño, una opción u otra. */
export interface DesignChallenge {
  id: string;
  project: ProjectId;
  scenario: string;
  title: string;
  description: string;
  decisions: DesignDecision[];
  /** Tablas que quedan si todas las decisiones son correctas. */
  finalTables: { name: string; cols: string[] }[];
  successExplanation: string;
  wrongExplanation: string;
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
  project: ProjectId;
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
  | DesignChallenge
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

/** Tabla del constructor táctil (pestaña "Crear BD"). */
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
