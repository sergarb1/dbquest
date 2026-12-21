import type {
  AnyChallenge,
  LevelMeta,
  ProjectId,
  ProjectMeta,
} from '../types/dbquest';
import { level1Challenges } from './level1_entities';
import { level2Challenges } from './level2_pk';
import { level3Challenges } from './level3_cardinality';
import { level4Challenges } from './level4_fk';
import { level5Challenges } from './level5_normalization';
import { level6Tables } from './level6_tables';
import { level7Cases } from './level7_cases';

/** Los cuatro proyectos temáticos: mismos niveles, distinto dominio. */
export const PROJECTS: ProjectMeta[] = [
  {
    id: 'rrhh',
    title: 'RR. HH.',
    subtitle: 'Personal, nóminas y formación',
    icon: 'users',
    description:
      'Departamentos, contratos, ausencias y formación obligatoria: el banco de pruebas clásico del diseño de BD.',
  },
  {
    id: 'salud',
    title: 'Salud',
    subtitle: 'Clínica, hospital y pacientes',
    icon: 'heart-pulse',
    description:
      'Pacientes, historiales, consultas y especialistas: modela datos clínicos sin perder ni un diagnóstico.',
  },
  {
    id: 'ecommerce',
    title: 'E-commerce & Streaming',
    subtitle: 'Tienda online, catálogo y vídeo',
    icon: 'shopping-bag',
    description:
      'Pedidos, catálogo, suscripciones y reproducciones: el dominio que más factura (y más se modela mal).',
  },
  {
    id: 'educacion',
    title: 'Educación',
    subtitle: 'Instituto, alumnado y profesorado',
    icon: 'graduation-cap',
    description:
      'Matrículas, asignaturas, exámenes y aulas: modela un centro educativo sin perder notas ni horarios.',
  },
];

/** Los siete niveles pedagógicos, iguales en todos los proyectos. */
export const LEVEL_DEFS: LevelMeta[] = [
  {
    id: 1,
    title: 'Entidad, atributo o ruido',
    subtitle: 'Aprende a mirar una frase como un diseñador de BD',
  },
  {
    id: 2,
    title: 'Elige la Clave Primaria',
    subtitle: 'La columna que identifica cada fila sin ambigüedad',
  },
  {
    id: 3,
    title: 'Cardinalidades 1:1, 1:N, N:M',
    subtitle: 'Dos preguntas Sí/No, di la cardinalidad y acéptala',
  },
  {
    id: 4,
    title: 'Claves ajenas y puentes',
    subtitle: 'Dónde vive la FK y cuándo romper un N:M',
  },
  {
    id: 5,
    title: 'Caza el desastre (1FN–3FN)',
    subtitle: 'Normaliza antes de que llegue a producción',
  },
  {
    id: 6,
    title: 'Decide las tablas',
    subtitle: 'Varias decisiones de diseño: una opción u otra',
  },
  {
    id: 7,
    title: 'Caso completo + DDL',
    subtitle: 'Del diagrama al CREATE TABLE de verdad',
  },
];

/** Retos agrupados por nivel, sin filtrar por proyecto. */
const byLevel: Record<number, AnyChallenge[]> = {
  1: level1Challenges,
  2: level2Challenges,
  3: level3Challenges,
  4: level4Challenges,
  5: level5Challenges,
  6: level6Tables,
  7: level7Cases,
};

/** Índice global challengeId → proyecto y nivel. */
export interface ChallengeIndexEntry {
  project: ProjectId;
  levelId: number;
}

export const challengeIndex: Record<string, ChallengeIndexEntry> = {};

for (const [levelKey, list] of Object.entries(byLevel)) {
  const levelId = Number(levelKey);
  for (const challenge of list) {
    challengeIndex[challenge.id] = { project: challenge.project, levelId };
  }
}

/** Retos de un proyecto y un nivel. */
export function challengesOf(projectId: ProjectId, levelId: number): AnyChallenge[] {
  return (byLevel[levelId] ?? []).filter((c) => c.project === projectId);
}

/** IDs de los retos de un proyecto y un nivel. */
export function idsOf(projectId: ProjectId, levelId: number): string[] {
  return challengesOf(projectId, levelId).map((c) => c.id);
}

/** Proyecto al que pertenece un reto (o undefined si el id no existe). */
export function projectOfChallenge(id: string): ProjectId | undefined {
  return challengeIndex[id]?.project;
}

/** Nivel al que pertenece un reto (o undefined si el id no existe). */
export function levelOfChallenge(id: string): number | undefined {
  return challengeIndex[id]?.levelId;
}

/** Número de retos de un nivel concreto dentro de un proyecto. */
export function levelChallengeCount(projectId: ProjectId, levelId: number): number {
  return challengesOf(projectId, levelId).length;
}

/** Número total de retos de un proyecto. */
export function projectChallengeCount(projectId: ProjectId): number {
  return Object.keys(challengeIndex).filter(
    (id) => challengeIndex[id].project === projectId,
  ).length;
}
