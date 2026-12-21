import type { NormalForm } from '../types/dbquest';

export interface Cheatsheet {
  levelId: number;
  title: string;
  subtitle: string;
  sections: { heading: string; items: string[] }[];
}

/**
 * Chuletas rápidas de cada nivel (1 al 7).
 */
export const cheatsheets: Cheatsheet[] = [
  {
    levelId: 1,
    title: 'Entidad, atributo o ruido',
    subtitle: 'Nivel 1 · Aprende a mirar una frase como un diseñador de BD',
    sections: [
      {
        heading: 'Entidad',
        items: [
          'Objeto del mundo real con identidad propia: Cliente, Mascota, Empleado, Pedido.',
          'Si puede "tener ficha" (un formulario con sus datos), es entidad.',
          'Se convierte en tabla: CLIENTES, MASCOTA, EMPLEADO...',
        ],
      },
      {
        heading: 'Atributo',
        items: [
          'Cualidad o dato que describe a una entidad: nombre, peso, fecha, salario.',
          'Se convierte en columna de una tabla.',
          'Regla: si tiene valor y se guarda, es atributo.',
        ],
      },
      {
        heading: 'Ruido',
        items: [
          'Verbos, adjetivos vacíos y frases de relleno: "anota", "registrado", "que le gusta".',
          'Las acciones son relaciones (rombos en el ER) o filas de eventos, no columnas.',
          'Si borrar la palabra no se pierde ningún dato, era ruido.',
        ],
      },
      {
        heading: 'Truco rápido',
        items: [
          'Pregúntate: ¿esto lo guardaría en una celda de Excel? Si no, no es atributo.',
          '"El empleado Marta cobra 28.000 €": Marta=entidad, 28.000 €=atributo, "cobra"=ruido.',
        ],
      },
    ],
  },
  {
    levelId: 2,
    title: 'Elegir la Clave Primaria (PK)',
    subtitle: 'Nivel 2 · La columna que identifica a cada fila sin ambigüedad',
    sections: [
      {
        heading: 'Las 4 reglas de oro',
        items: [
          'UNICIDAD: dos filas jamás pueden repetir el valor.',
          'NO NUNCA puede ser NULL: sin valor no hay identidad.',
          'ESTABILIDAD: no cambia con el tiempo (ni con cambios de nombre, email o matrícula).',
          'MINIMALIDAD: si es compuesta, quita columnas hasta que siga siendo única.',
        ],
      },
      {
        heading: 'PK natural vs surrogate',
        items: [
          'Natural: ISBN, matrícula, NIF... viene del mundo real. Va bien si es estable y controlado.',
          'Surrogate (id interno): id_empleado, id_cliente... lo inventa la BD. Casi siempre más segura.',
          'Evita como PK: nombres, emails, fechas, salarios, teléfonos con comas.',
        ],
      },
      {
        heading: 'Errores típicos de examen',
        items: [
          'Usar nombre cuando hay homónimos → violación de unicidad.',
          'Usar email cuando el usuario lo cambia → reescribes la PK y rompes las FK.',
          'Usar fecha: todos los pedidos del mismo día chocan.',
        ],
      },
    ],
  },
  {
    levelId: 3,
    title: 'Cardinalidades: 1:1, 1:N y N:M',
    subtitle: 'Nivel 3 · Dos preguntas Sí/No y tienes la respuesta',
    sections: [
      {
        heading: 'El método de las dos preguntas',
        items: [
          'Pregunta 1 (A → B): ¿un A puede tener varios B?  ·  Pregunta 2 (B → A): ¿un B puede tener varios A?',
          'No + No → 1:1 (Usuario–Perfil clásico)',
          'Sí + No → 1:N (Cliente–Mascota: el lado N guarda la FK)',
          'No + Sí → N:1 (leído al revés: misma relación, FK en el otro lado)',
          'Sí + Sí → N:M → ¡tabla puente!',
        ],
      },
      {
        heading: 'Dónde va la FK',
        items: [
          '1:N → la FK vive SIEMPRE en el lado N.',
          '1:1 → puede vivir en cualquiera de los dos lados (lo habitual: en la tabla "hija").',
          'N:M → ninguna de las dos: tabla intermedia con las dos FK (juntas, su PK).',
        ],
      },
      {
        heading: 'Ejemplos de memoria',
        items: [
          'Departamento–Empleado = 1:N · Empleado–Ausencia = 1:N',
          'Empleado–Curso (formación) = N:M · País–Capital = 1:1',
          'Pedido–LíneaPedido = 1:N · Playlist–Canción = N:M',
        ],
      },
    ],
  },
  {
    levelId: 4,
    title: 'Claves ajenas y tablas puente',
    subtitle: 'Nivel 4 · Dónde vive la FK y cuándo toca romper un N:M',
    sections: [
      {
        heading: 'Regla de la FK',
        items: [
          'En 1:N: la FK va en el lado N, con NOT NULL si la relación es obligatoria.',
          'La FK apunta a la PK de la otra tabla (mismo tipo de dato).',
          'Nunca en el lado 1: duplicarías la fila maestra por cada hija.',
        ],
      },
      {
        heading: 'Romper un N:M',
        items: [
          'Tabla puente = las dos PK/FK juntas como PK compuesta.',
          'Si la unión tiene datos propios (cantidad, fecha, nota), van en la puente.',
          'Nunca guardes listas con comas en una celda: eso es 1FN gritando por ayuda.',
        ],
      },
      {
        heading: 'Checklist antes de dar por bueno un diseño',
        items: [
          '¿Toda tabla tiene PK?',
          '¿Toda FK apunta a una PK existente?',
          '¿Hay columnas con listas o varias piezas en una celda?',
          '¿Se repite un dato maestro en muchas filas hijas?',
        ],
      },
    ],
  },
  {
    levelId: 5,
    title: 'Normalización: 1FN, 2FN y 3FN',
    subtitle: 'Nivel 5 · Caza el desastre antes de que llegue a producción',
    sections: [
      {
        heading: '1FN — valores atómicos',
        items: [
          'Cada celda, UN solo valor: no comas, no arrays, no "curso1, curso2".',
          'Si necesitas buscar dentro de la celda, ya está rota.',
          'Solución: tabla nueva (ej. TELEFONOS con id_empleado FK).',
        ],
      },
      {
        heading: '2FN — sin dependencias parciales',
        items: [
          'Aplica con PK COMPUESTA.',
          'Ninguna columna puede depender de "solo una parte" de la PK.',
          'Ej.: en (id_nomina, concepto), nombre_empleado depende solo de id_nomina → sacarlo.',
        ],
      },
      {
        heading: '3FN — sin transitividad',
        items: [
          'Nada depende de la PK a través de otra columna (PK → id_depto → nombre_depto).',
          'Los datos "de otro tema" viven en su propia tabla.',
          'Ej.: nombre_departamento no va en NOMINAS, va en DEPARTAMENTOS.',
        ],
      },
      {
        heading: 'Orden mágico',
        items: [
          'Primero arregla 1FN, luego 2FN y por último 3FN: si saltas pasos, se rompe todo.',
        ],
      },
    ],
  },
  {
    levelId: 6,
    title: 'Decide las tablas',
    subtitle: 'Nivel 6 · Varias decisiones de diseño y solo una opción es la buena',
    sections: [
      {
        heading: '¿Tabla nueva o columna?',
        items: [
          'Si el dato se repite en muchas filas (nombre del departamento), va a su propia tabla.',
          'Si el dato es de uno en uno (diagnóstico de la consulta), se queda como columna.',
          'Un catálogo (categorías, tipos de ausencia, especialidades) siempre merece tabla.',
        ],
      },
      {
        heading: 'Las 4 decisiones que más se fallan',
        items: [
          'Listas con comas en una celda: siempre tabla puente.',
          'Datos que cambian solos (edad, media, total de días): no se guardan, se calculan.',
          'Histórico (precio pagado, plan contratado, notas): se guarda en la fila del hecho.',
          'Clave primaria: id interno; el dato único (DNI, email) va con UNIQUE.',
        ],
      },
      {
        heading: 'Regla final',
        items: [
          'Ni de menos (comas y datos mezclados) ni de más (tablas para datos de uno en uno).',
          'Prueba rápida: ¿esto se repite en varias filas? Tabla. ¿Es único para una fila? Columna.',
        ],
      },
    ],
  },
  {
    levelId: 7,
    title: 'Caso completo: del ER al DDL',
    subtitle: 'Nivel 7 · Checklist final de diseño de principio a fin',
    sections: [
      {
        heading: 'Método en 5 pasos',
        items: [
          '1. Lista entidades y atributos (mata el ruido).',
          '2. Relaciona: dos preguntas Sí/No → 1:1, 1:N o N:M.',
          '3. Coloca las FK en el lado N y rompe los N:M con tablas puentes.',
          '4. Normaliza: 1FN → 2FN → 3FN.',
          '5. Escribe el DDL: PK, FK, NOT NULL, UNIQUE y CHECK.',
        ],
      },
      {
        heading: 'Recuerda en el CREATE TABLE',
        items: [
          'PRIMARY KEY en cada tabla (o compuesta en la puente).',
          'FOREIGN KEY ... REFERENCES tabla(pk) en todo lado N.',
          'NOT NULL en lo obligatorio (evita huecos raros).',
          'UNIQUE donde aplica (emails, códigos, NSS).',
        ],
      },
      {
        heading: 'Errores que rompen el DDL',
        items: [
          'FK a una tabla que no existe o a columna que no es PK.',
          'Tipos de dato incoherentes (INT vs VARCHAR para el mismo id).',
          'Olvidar la tabla puente y acabar con columnas coma-separadas.',
        ],
      },
    ],
  },
];

/** Chuleta de un nivel concreto. */
export function cheatsheetFor(levelId: number): Cheatsheet | undefined {
  return cheatsheets.find((c) => c.levelId === levelId);
}

/** Nombre amigable de una forma normal. */
export const nfLabels: Record<NormalForm, string> = {
  '1FN': '1ª Forma Normal (1FN)',
  '2FN': '2ª Forma Normal (2FN)',
  '3FN': '3ª Forma Normal (3FN)',
};
