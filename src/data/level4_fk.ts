import type { FkChallenge } from '../types/dbquest';

/**
 * Nivel 4 — ¿Dónde va la FK o qué tabla intermedia creamos?
 * 8 retos, varios de RR. HH., con badTablePreview en los errores.
 */
export const level4Challenges: FkChallenge[] = [
  {
    id: 'l4fk01',
    scenario: 'Clínica veterinaria: Cliente tiene Mascota',
    description:
      'Ya sabes que la relación es 1:N: un cliente tiene muchas mascotas y cada mascota tiene un solo dueño.',
    entityA: 'Cliente',
    entityB: 'Mascota',
    relationVerb: 'tiene',
    cardinality: '1:N',
    question: '¿En qué tabla debe vivir la columna id_cliente?',
    options: [
      {
        id: 'a',
        label: 'En la tabla MASCOTA',
        isCorrect: true,
      },
      {
        id: 'b',
        label: 'En la tabla CLIENTE',
        isCorrect: false,
        wrongTitle: 'Al revés: la FK siempre va en el lado N',
        wrongExplanation:
          'La columna id_cliente en CLIENTE sería ridícula: la cliente ya tiene su propia PK. Apuntar a sí mismo no dice nada. La FK vive donde hay muchos: en MASCOTA.',
        badTablePreview: {
          name: 'CLIENTE',
          cols: ['id_cliente (PK)', 'nombre', 'email', 'id_cliente (FK) ❌'],
        },
      },
      {
        id: 'c',
        label: 'En una tabla aparte CLIENTE_MASCOTA',
        isCorrect: false,
        wrongTitle: 'No hace falta tabla puente en 1:N',
        wrongExplanation:
          'Las tablas intermedias son para relaciones N:M. En 1:N basta una sola columna FK en el lado N (MASCOTA). Crearías filas redundantes.',
      },
    ],
    successExplanation:
      'Exacto: en una relación 1:N la FK va siempre en el lado N. MASCOTA lleva id_cliente como FK que apunta a CLIENTE(id_cliente).',
  },
  {
    id: 'l4fk02',
    scenario: 'Instituto: Alumno cursa Asignatura (N:M)',
    description:
      'Un alumno cursa muchas asignaturas y cada asignatura tiene muchos alumnos: N:M, así que necesitamos una tabla puente.',
    entityA: 'Alumno',
    entityB: 'Asignatura',
    relationVerb: 'cursa',
    cardinality: 'N:M',
    question: '¿Cómo rompemos la relación N:M?',
    options: [
      {
        id: 'a',
        label: 'Crear MATRICULA(id_alumno, id_asignatura) con ambas FK',
        isCorrect: true,
      },
      {
        id: 'b',
        label: 'Poner id_asignatura en ALUMNO',
        isCorrect: false,
        wrongTitle: 'Solo cabría una asignatura por alumno',
        wrongExplanation:
          'Una columna en ALUMNO limita a 1:N al revés: cada alumno tendría una única asignatura. Para N:M hacen falta las dos claves juntas en una tabla puente.',
        badTablePreview: {
          name: 'ALUMNO',
          cols: ['id_alumno (PK)', 'nombre', 'id_asignatura (FK) ❌'],
        },
      },
      {
        id: 'c',
        label: 'Duplicar la tabla ALUMNO por cada asignatura',
        isCorrect: false,
        wrongTitle: 'Redundancia pura',
        wrongExplanation:
          'Copiarías nombre, dni y dirección por cada matrícula: al cambiar la dirección de un alumno tendrías que actualizar decenas de filas. Violación clásica de 1FN/2FN.',
      },
    ],
    successExplanation:
      'La forma canónica de romper N:M es la tabla puente: MATRICULA con id_alumno e id_asignatura como FK compuestas (y juntas forman la PK).',
  },
  {
    id: 'l4fk03',
    scenario: 'RR. HH.: Equipo de proyecto tiene Empleados',
    description:
      'El equipo "Migración CRM" agrupa a varios empleados; cada empleado está asignado a un solo equipo de proyecto.',
    entityA: 'EquipoProyecto',
    entityB: 'Empleado',
    relationVerb: 'agrupa a',
    cardinality: '1:N',
    question: '¿Dónde va id_equipo?',
    options: [
      {
        id: 'a',
        label: 'En la tabla EMPLEADO',
        isCorrect: true,
      },
      {
        id: 'b',
        label: 'En la tabla EQUIPO_PROYECTO',
        isCorrect: false,
        wrongTitle: 'El lado 1 no lleva la FK',
        wrongExplanation:
          'EQUIPO_PROYECTO ya tiene su propia PK. Meter id_equipo ahí dentro sería una auto-referencia sin sentido: no sabrías qué empleados lo forman.',
        badTablePreview: {
          name: 'EQUIPO_PROYECTO',
          cols: ['id_equipo (PK)', 'nombre', 'id_equipo (FK) ❌'],
        },
      },
      {
        id: 'c',
        label: 'En una tabla puente EQUIPO_EMPLEADO',
        isCorrect: false,
        wrongTitle: 'Solo si un empleado pudiera estar en varios equipos',
        wrongExplanation:
          'Como cada empleado tiene un único equipo activo, la FK simple en EMPLEADO es suficiente. La tabla puente reservaríamos para un empleado con varios equipos simultáneos.',
      },
    ],
    successExplanation:
      '1:N puro: id_equipo vive en EMPLEADO como FK. Así el equipo "sabe" a quién agrupa sin duplicar datos.',
  },
  {
    id: 'l4fk04',
    scenario: 'E-commerce: Producto aparece en Pedido (N:M)',
    description:
      'Un pedido lleva muchos productos y un producto aparece en muchos pedidos: N:M.',
    entityA: 'Producto',
    entityB: 'Pedido',
    relationVerb: 'se incluye en',
    cardinality: 'N:M',
    question: '¿Qué tabla creamos y qué columnas lleva?',
    options: [
      {
        id: 'a',
        label: 'LINEA_PEDIDO(id_pedido, id_producto, cantidad, precio)',
        isCorrect: true,
      },
      {
        id: 'b',
        label: 'Poner id_pedido en PRODUCTO',
        isCorrect: false,
        wrongTitle: 'Un producto solo podría estar en un pedido',
        wrongExplanation:
          'El producto "Teclado" se vende miles de veces: una columna id_pedido solo guarda el último pedido y perderíamos todo el histórico de ventas.',
        badTablePreview: {
          name: 'PRODUCTO',
          cols: ['id_producto (PK)', 'nombre', 'precio', 'id_pedido (FK) ❌'],
        },
      },
      {
        id: 'c',
        label: 'Añadir columna productos a PEDIDO con comas',
        isCorrect: false,
        wrongTitle: 'Violación directa de 1FN',
        wrongExplanation:
          'Una celda "1,5,12" con los ids es ilegible, no permite JOIN ni restricciones FK, y al cambiar el precio de un producto no puedes actualizarlo por línea.',
      },
    ],
    successExplanation:
      'N:M + datos propios de la unión (cantidad, precio en ese momento) = tabla puente LINEA_PEDIDO con las dos FK y su propio atributo.',
  },
  {
    id: 'l4fk05',
    scenario: 'RR. HH.: Departamento tiene Empleados',
    description:
      'Relación 1:N clásica: un departamento agrupa a muchos empleados y cada empleado pertenece a un departamento.',
    entityA: 'Departamento',
    entityB: 'Empleado',
    relationVerb: 'agrupa a',
    cardinality: '1:N',
    question: '¿Dónde va la FK id_departamento?',
    options: [
      {
        id: 'a',
        label: 'En la tabla EMPLEADO',
        isCorrect: true,
      },
      {
        id: 'b',
        label: 'En la tabla DEPARTAMENTO',
        isCorrect: false,
        wrongTitle: 'Eso no indica pertenencia',
        wrongExplanation:
          'DEPARTAMENTO no necesita saber en qué fila de sí mismo vive cada empleado. Con id_departamento ahí solo tendrías una columna que se repite o se queda vacía.',
        badTablePreview: {
          name: 'DEPARTAMENTO',
          cols: ['id_departamento (PK)', 'nombre', 'presupuesto', 'id_departamento (FK) ❌'],
        },
      },
      {
        id: 'c',
        label: 'En una tabla puente DEPARTAMENTO_EMPLEADO',
        isCorrect: false,
        wrongTitle: 'Demasiado artificio para 1:N',
        wrongExplanation:
          'Una tabla puente con una sola FK útil por fila duplicaría DEPARTAMENTO innecesariamente. Solo se justifica si un empleado pudiera pertenecer a varios departamentos a la vez.',
      },
    ],
    successExplanation:
      'La FK id_departamento va en EMPLEADO. Es el esquema estándar de RR. HH.: una fila por empleado apuntando a su departamento.',
  },
  {
    id: 'l4fk06',
    scenario: 'RR. HH.: Empleado genera Ausencias (1:N)',
    description:
      'Cada empleado acumula ausencias (vacaciones, bajas...) y cada ausencia pertenece a un único empleado.',
    entityA: 'Empleado',
    entityB: 'Ausencia',
    relationVerb: 'registra',
    cardinality: '1:N',
    question: '¿Dónde va id_empleado?',
    options: [
      {
        id: 'a',
        label: 'En la tabla AUSENCIA',
        isCorrect: true,
      },
      {
        id: 'b',
        label: 'En la tabla EMPLEADO',
        isCorrect: false,
        wrongTitle: 'Solo guardarías la última ausencia',
        wrongExplanation:
          'Si EMPLEADO tuviera id_ausencia, cada persona tendría un único registro de ausencia: al pedir el segundo mes de vacaciones perderías el primero.',
        badTablePreview: {
          name: 'EMPLEADO',
          cols: ['id_empleado (PK)', 'nombre', 'nss', 'id_ausencia (FK) ❌'],
        },
      },
      {
        id: 'c',
        label: 'En una tabla puente EMPLEADO_AUSENCIA',
        isCorrect: false,
        wrongTitle: 'Sin relación N:M no hay puente',
        wrongExplanation:
          'Una ausencia no se "comparte" entre empleados: es un evento propio de una persona. Con id_empleado dentro de AUSENCIA es suficiente.',
      },
    ],
    successExplanation:
      'Correcto: AUSENCIA lleva id_empleado como FK. Además puedes usar id_ausencia como PK para identificar cada evento de forma única.',
  },
  {
    id: 'l4fk07',
    scenario: 'RR. HH.: Departamento y Empleado (el error del lado 1)',
    description:
      'Relación 1:N: Departamento → Empleado. Un compañero ha diseñado esta tabla y el informe de RR. HH. sale duplicado.',
    entityA: 'Departamento',
    entityB: 'Empleado',
    relationVerb: 'agrupa a',
    cardinality: '1:N',
    question: '¿Qué falla en este diseño y cómo se arregla?',
    options: [
      {
        id: 'a',
        label: 'La FK está en el lado 1: hay que mover id_departamento a EMPLEADO',
        isCorrect: true,
      },
      {
        id: 'b',
        label: 'Nada, el diseño es correcto',
        isCorrect: false,
        wrongTitle: 'El departamento se duplicaría por cada empleado',
        wrongExplanation:
          'Con id_empleado en DEPARTAMENTO aparecería una fila de Departamento por cada persona: "Ventas" repetido 30 veces con datos de presupuesto duplicados.',
        badTablePreview: {
          name: 'DEPARTAMENTO',
          cols: ['id_departamento (PK)', 'nombre', 'presupuesto', 'id_empleado (FK) ❌'],
        },
      },
      {
        id: 'c',
        label: 'Falta una tabla puente DEPARTAMENTO_EMPLEADO',
        isCorrect: false,
        wrongTitle: 'No es una relación N:M',
        wrongExplanation:
          'Como cada empleado tiene un departamento, no hace falta tabla intermedia: solo mover la FK al lado N (EMPLEADO).',
      },
    ],
    successExplanation:
      'La FK siempre en el lado N. DEPARTAMENTO conserva su PK y EMPLEADO gana id_departamento como FK: una fila por empleado, cero duplicados.',
  },
  {
    id: 'l4fk08',
    scenario: 'RR. HH.: Formación obligatoria Empleado–Curso (N:M)',
    description:
      'Todos los empleados deben hacer cursos de formación y cada curso lo hacen muchas personas: N:M con fechas de finalización propias.',
    entityA: 'Empleado',
    entityB: 'Curso',
    relationVerb: 'realiza',
    cardinality: 'N:M',
    question: '¿Cómo modelamos quién hizo qué curso y cuándo?',
    options: [
      {
        id: 'a',
        label: 'FORMACION(id_empleado, id_curso, fecha_fin, nota) con FK compuestas',
        isCorrect: true,
      },
      {
        id: 'b',
        label: 'Columna cursos con comas en EMPLEADO',
        isCorrect: false,
        wrongTitle: 'Rompe 1FN y no guarda fechas',
        wrongExplanation:
          'La celda "PRL,DPO,SQL" no admite FK, no puedes registrar la fecha de cada curso ni filtrar "quién tiene PRL caducado".',
        badTablePreview: {
          name: 'EMPLEADO',
          cols: ['id_empleado (PK)', 'nombre', 'cursos (VARCHAR) ❌', 'fecha_fin'],
        },
      },
      {
        id: 'c',
        label: 'Columna empleado en CURSO',
        isCorrect: false,
        wrongTitle: 'Un curso solo tendría un alumno',
        wrongExplanation:
          'Guardar id_empleado en CURSO limita a un participante por edición del curso: perderías a toda la plantilla que también lo cursó.',
        badTablePreview: {
          name: 'CURSO',
          cols: ['id_curso (PK)', 'nombre', 'horas', 'id_empleado (FK) ❌'],
        },
      },
    ],
    successExplanation:
      'N:M con atributos propios = tabla puente FORMACION: las dos FK juntas forman la PK y ahí guardas fecha_fin y nota de cada persona.',
  },
];
