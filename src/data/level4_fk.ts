import type { FkChallenge } from '../types/dbquest';

/**
 * Nivel 4 — ¿Dónde va la FK o qué tabla intermedia creamos?
 * 20 retos repartidos entre RR. HH. (5), Salud (5), E-commerce & Streaming (5)
 * y Educación (5),
 * con badTablePreview en los errores.
 */
export const level4Challenges: FkChallenge[] = [
  {
    id: 'l4fk01',
    project: 'salud',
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
    project: 'ecommerce',
    scenario: 'E-commerce: Cliente marca Producto como favorito (N:M)',
    description:
      'Un cliente guarda muchos productos en favoritos y un producto lo guardan miles de clientes: N:M, así que necesitamos una tabla puente.',
    entityA: 'Cliente',
    entityB: 'Producto',
    relationVerb: 'marca como favorito',
    cardinality: 'N:M',
    question: '¿Cómo rompemos la relación N:M?',
    options: [
      {
        id: 'a',
        label: 'Crear FAVORITO(id_cliente, id_producto, fecha_alta) con ambas FK',
        isCorrect: true,
      },
      {
        id: 'b',
        label: 'Poner id_producto en CLIENTE',
        isCorrect: false,
        wrongTitle: 'Solo cabría un favorito por cliente',
        wrongExplanation:
          'Una columna en CLIENTE limita a 1:N al revés: cada cliente tendría un único favorito. Para N:M hacen falta las dos claves juntas en una tabla puente.',
        badTablePreview: {
          name: 'CLIENTE',
          cols: ['id_cliente (PK)', 'nombre', 'id_producto (FK) ❌'],
        },
      },
      {
        id: 'c',
        label: 'Duplicar la tabla CLIENTE por cada favorito',
        isCorrect: false,
        wrongTitle: 'Redundancia pura',
        wrongExplanation:
          'Copiarías nombre, email y dirección por cada favorito: al cambiar la dirección de un cliente tendrías que actualizar decenas de filas. Violación clásica de 1FN/2FN.',
      },
    ],
    successExplanation:
      'La forma canónica de romper N:M es la tabla puente: FAVORITO con id_cliente e id_producto como FK compuestas (y juntas forman la PK).',
  },
  {
    id: 'l4fk03',
    project: 'rrhh',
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
    project: 'ecommerce',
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
    project: 'rrhh',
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
    project: 'rrhh',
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
    project: 'rrhh',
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
    project: 'rrhh',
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
  {
    id: 'l4fk09',
    project: 'salud',
    scenario: 'Salud: Paciente registra Alergias (1:N)',
    description:
      'Cada paciente puede tener varias alergias y cada alergia pertenece a un único paciente.',
    entityA: 'Paciente',
    entityB: 'Alergia',
    relationVerb: 'registra',
    cardinality: '1:N',
    question: '¿Dónde va la FK id_paciente?',
    options: [
      {
        id: 'a',
        label: 'En la tabla ALERGIA',
        isCorrect: true,
      },
      {
        id: 'b',
        label: 'En la tabla PACIENTE',
        isCorrect: false,
        wrongTitle: 'Solo guardarías la última alergia',
        wrongExplanation:
          'Si PACIENTE tuviera id_alergia, cada persona tendría una única alergia registrada: la segunda sustancia borraría la primera, y eso en un historial clínico es un riesgo real.',
        badTablePreview: {
          name: 'PACIENTE',
          cols: ['id_paciente (PK)', 'nombre', 'id_alergia (FK) ❌'],
        },
      },
      {
        id: 'c',
        label: 'En una tabla puente PACIENTE_ALERGIA',
        isCorrect: false,
        wrongTitle: 'Una alergia no se comparte entre pacientes',
        wrongExplanation:
          'Cada alergia es un dato propio de una persona: id_paciente dentro de ALERGIA es suficiente. La tabla puente solo se justifica en N:M.',
      },
    ],
    successExplanation:
      'Correcto: ALERGIA lleva id_paciente como FK y su propia PK id_alergia. Así acumulas todas las sustancias sin perder ninguna.',
  },
  {
    id: 'l4fk10',
    project: 'salud',
    scenario: 'Salud: Especialidad agrupa Médicos (1:N)',
    description:
      'Muchos médicos comparten especialidad (Cardiología, Pediatría...) y cada médico tiene una sola especialidad principal.',
    entityA: 'Especialidad',
    entityB: 'Medico',
    relationVerb: 'agrupa a',
    cardinality: '1:N',
    question: '¿Dónde va la FK id_especialidad?',
    options: [
      {
        id: 'a',
        label: 'En la tabla MEDICO',
        isCorrect: true,
      },
      {
        id: 'b',
        label: 'En la tabla ESPECIALIDAD',
        isCorrect: false,
        wrongTitle: 'La especialidad no apunta a sus médicos',
        wrongExplanation:
          'ESPECIALIDAD ya tiene su PK. Si le añades id_medico solo cabría un médico por especialidad y perderías a los cardiólogos restantes.',
        badTablePreview: {
          name: 'ESPECIALIDAD',
          cols: ['id_especialidad (PK)', 'nombre', 'id_medico (FK) ❌'],
        },
      },
      {
        id: 'c',
        label: 'En una tabla puente ESPECIALIDAD_MEDICO',
        isCorrect: false,
        wrongTitle: 'Sobra una tabla para 1:N',
        wrongExplanation:
          'Como cada médico tiene una única especialidad, basta con id_especialidad en MEDICO. Un puente solo aportaría filas redundantes.',
      },
    ],
    successExplanation:
      'La FK viaja al lado N: MEDICO gana id_especialidad. Una pocas especialidades se reutilizan en cientos de médicos sin duplicar el nombre.',
  },
  {
    id: 'l4fk11',
    project: 'salud',
    scenario: 'Salud: Receta y Medicamento (N:M con dosis)',
    description:
      'Una receta incluye varios medicamentos y un mismo medicamento aparece en miles de recetas, con dosis y pauta propias de cada paciente.',
    entityA: 'Receta',
    entityB: 'Medicamento',
    relationVerb: 'prescribe',
    cardinality: 'N:M',
    question: '¿Cómo modelamos quién toma qué y con qué pauta?',
    options: [
      {
        id: 'a',
        label: 'LINEA_RECETA(id_receta, id_medicamento, dosis, pauta) con FK compuestas',
        isCorrect: true,
      },
      {
        id: 'b',
        label: 'Columna medicamentos con comas en RECETA',
        isCorrect: false,
        wrongTitle: 'Rompe 1FN y pierde la dosis',
        wrongExplanation:
          'La celda "Ibuprofeno,Paracetamol" no admite FK, no permite guardar la pauta de cada fármaco ni consultar interacciones. Es el error más grave en una BD clínica.',
        badTablePreview: {
          name: 'RECETA',
          cols: ['id_receta (PK)', 'id_paciente (FK)', 'medicamentos (VARCHAR) ❌'],
        },
      },
      {
        id: 'c',
        label: 'Columna receta en MEDICAMENTO',
        isCorrect: false,
        wrongTitle: 'Un medicamento solo cabría en una receta',
        wrongExplanation:
          'El paracetamol se prescribe miles de veces: una columna id_receta en MEDICAMENTO guardaría solo la última receta y perderías el resto.',
        badTablePreview: {
          name: 'MEDICAMENTO',
          cols: ['id_medicamento (PK)', 'nombre', 'id_receta (FK) ❌'],
        },
      },
    ],
    successExplanation:
      'N:M con atributos propios = tabla puente LINEA_RECETA: las dos FK juntas forman la PK y ahí viven dosis y pauta de cada medicamento.',
  },
  {
    id: 'l4fk12',
    project: 'salud',
    scenario: 'Salud: Ingreso y Prueba diagnóstica (1:N)',
    description:
      'Un ingreso hospitalario pide varias pruebas diagnósticas y cada prueba pertenece a un único ingreso.',
    entityA: 'Ingreso',
    entityB: 'Prueba',
    relationVerb: 'solicita',
    cardinality: '1:N',
    question: '¿Dónde va id_ingreso?',
    options: [
      {
        id: 'a',
        label: 'En la tabla PRUEBA',
        isCorrect: true,
      },
      {
        id: 'b',
        label: 'En la tabla INGRESO',
        isCorrect: false,
        wrongTitle: 'Solo cabría una prueba por ingreso',
        wrongExplanation:
          'Con id_prueba en INGRESO cada ingreso solo podría tener una prueba: una analítica y una radiografía ya no cabrían juntas. La FK va en PRUEBA.',
        badTablePreview: {
          name: 'INGRESO',
          cols: ['id_ingreso (PK)', 'id_paciente (FK)', 'id_prueba (FK) ❌'],
        },
      },
      {
        id: 'c',
        label: 'En una tabla puente INGRESO_PRUEBA',
        isCorrect: false,
        wrongTitle: 'No es una relación N:M',
        wrongExplanation:
          'Una prueba se realiza dentro de un único ingreso, no se comparte: con id_ingreso en PRUEBA tienes el 1:N resuelto y sin filas de más.',
      },
    ],
    successExplanation:
      'PRUEBA lleva id_ingreso como FK. El ingreso es la cabecera del episodio y cada prueba cuelga directamente de él.',
  },
  {
    id: 'l4fk13',
    project: 'ecommerce',
    scenario: 'E-commerce: Cliente con Direcciones de envío (1:N)',
    description:
      'Cada cliente puede guardar varias direcciones de envío (casa, oficina...) y cada dirección pertenece a un único cliente.',
    entityA: 'Cliente',
    entityB: 'Direccion',
    relationVerb: 'guarda',
    cardinality: '1:N',
    question: '¿Dónde va id_cliente?',
    options: [
      {
        id: 'a',
        label: 'En la tabla DIRECCION',
        isCorrect: true,
      },
      {
        id: 'b',
        label: 'En la tabla CLIENTE',
        isCorrect: false,
        wrongTitle: 'Solo cabría una dirección',
        wrongExplanation:
          'Con id_direccion en CLIENTE cada cliente tendría una única dirección. Al añadir la de la oficina borrarías la de casa y los pedidos ya enviados perderían su destino.',
        badTablePreview: {
          name: 'CLIENTE',
          cols: ['id_cliente (PK)', 'nombre', 'id_direccion (FK) ❌'],
        },
      },
      {
        id: 'c',
        label: 'En una tabla puente CLIENTE_DIRECCION',
        isCorrect: false,
        wrongTitle: 'Complicación innecesaria',
        wrongExplanation:
          'Una dirección pertenece a un solo cliente y no se comparte entre cuentas: no hay N:M que romper. La FK simple en DIRECCION sobra.',
      },
    ],
    successExplanation:
      'Perfecto: DIRECCION lleva id_cliente como FK y su PK id_direccion. El cliente puede tener todas las direcciones que quiera.',
  },
  {
    id: 'l4fk14',
    project: 'ecommerce',
    scenario: 'Streaming: Título clasificado en Géneros (N:M)',
    description:
      'Una serie o película puede tener varios géneros y cada género agrupa miles de títulos: N:M.',
    entityA: 'Titulo',
    entityB: 'Genero',
    relationVerb: 'se clasifica en',
    cardinality: 'N:M',
    question: '¿Cómo clasificamos los títulos por género?',
    options: [
      {
        id: 'a',
        label: 'Crear TITULO_GENERO(id_titulo, id_genero) con las dos FK como PK',
        isCorrect: true,
      },
      {
        id: 'b',
        label: 'Poner id_genero en TITULO',
        isCorrect: false,
        wrongTitle: 'Cada título solo tendría un género',
        wrongExplanation:
          '"Nebulosa" es Ciencia Ficción y Suspense: con una columna solo cabría uno. Además un género se repetiría en miles de títulos sin problema.',
        badTablePreview: {
          name: 'TITULO',
          cols: ['id_titulo (PK)', 'titulo', 'id_genero (FK) ❌'],
        },
      },
      {
        id: 'c',
        label: 'Columna generos con comas en TITULO',
        isCorrect: false,
        wrongTitle: 'Violación de 1FN',
        wrongExplanation:
          'La celda "Ciencia Ficción,Suspense" no admite FK ni permite filtrar por género con un INDEX. El catálogo se vuelve lento e inconsistente.',
      },
    ],
    successExplanation:
      'N:M resuelto con TITULO_GENERO: las dos FK forman la PK compuesta y puedes añadir atributos de la clasificación si algún día hacen falta.',
  },
  {
    id: 'l4fk15',
    project: 'ecommerce',
    scenario: 'E-commerce: Pedido y Envío (1:1)',
    description:
      'Cada pedido genera un único envío y cada envío corresponde a un único pedido.',
    entityA: 'Pedido',
    entityB: 'Envio',
    relationVerb: 'genera',
    cardinality: '1:1',
    question: '¿Cómo garantizamos que un pedido tenga como máximo un envío?',
    options: [
      {
        id: 'a',
        label: 'ENVIO con id_pedido como PK y FK a la vez',
        isCorrect: true,
      },
      {
        id: 'b',
        label: 'ENVIO con id_pedido como FK normal, sin UNIQUE',
        isCorrect: false,
        wrongTitle: 'Dos envíos para el mismo pedido',
        wrongExplanation:
          'Sin restricción de unicidad nada impide crear dos envíos del mismo pedido: el cliente recibiría el paquete dos veces y el coste se duplicaría.',
        badTablePreview: {
          name: 'ENVIO',
          cols: ['id_envio (PK)', 'id_pedido (FK)', 'transportista ❌'],
        },
      },
      {
        id: 'c',
        label: 'Tabla puente PEDIDO_ENVIO',
        isCorrect: false,
        wrongTitle: 'Un puente para un 1:1 no tiene sentido',
        wrongExplanation:
          'La tabla puente es para N:M. En 1:1 sobra una tabla intermedia: basta con compartir la clave en ENVIO.',
      },
    ],
    successExplanation:
      'Correcto: en un 1:1 una de las tablas comparte la PK de la otra. ENVIO usa id_pedido como PK y FK, así no puede haber dos envíos del mismo pedido.',
  },
  {
    id: 'l4fk16',
    project: 'educacion',
    scenario: 'Educación: Alumno y Matrícula (1:N)',
    description:
      'Un alumno tiene varias matrículas (una por asignatura) y cada matrícula pertenece a un único alumno.',
    entityA: 'Alumno',
    entityB: 'Matricula',
    relationVerb: 'tiene',
    cardinality: '1:N',
    question: '¿Dónde va id_alumno?',
    options: [
      {
        id: 'a',
        label: 'En la tabla MATRICULA',
        isCorrect: true,
      },
      {
        id: 'b',
        label: 'En la tabla ALUMNO',
        isCorrect: false,
        wrongTitle: 'Solo cabría una asignatura por alumno',
        wrongExplanation:
          'Con id_matricula en ALUMNO cada alumno tendría una única asignatura matriculada. Al apuntarse a la segunda, la primera desaparecería del sistema.',
        badTablePreview: {
          name: 'ALUMNO',
          cols: ['id_alumno (PK)', 'nombre', 'id_matricula (FK) ❌'],
        },
      },
      {
        id: 'c',
        label: 'En una tabla puente ALUMNO_MATRICULA',
        isCorrect: false,
        wrongTitle: 'La matrícula ya es la tabla del lado N',
        wrongExplanation:
          'MATRICULA es precisamente la tabla que acumula las filas. Crear otro puente encima solo añade una capa inútil.',
      },
    ],
    successExplanation:
      'Correcto: MATRICULA lleva id_alumno como FK. Cada fila es una asignatura matriculada y el alumno puede tener todas las que quiera.',
  },
  {
    id: 'l4fk17',
    project: 'educacion',
    scenario: 'Educación: Profesor imparte Asignatura (N:M)',
    description:
      'Un profesor imparte varias asignaturas y una asignatura puede ser impartida por varios profesores.',
    entityA: 'Profesor',
    entityB: 'Asignatura',
    relationVerb: 'imparte',
    cardinality: 'N:M',
    question: '¿Cómo modelamos quién imparte qué?',
    options: [
      {
        id: 'a',
        label: 'PROFESOR_ASIGNATURA(id_profesor, id_asignatura, curso)',
        isCorrect: true,
      },
      {
        id: 'b',
        label: 'Poner id_asignatura en PROFESOR',
        isCorrect: false,
        wrongTitle: 'Un profesor solo tendría una asignatura',
        wrongExplanation:
          'Con una columna en PROFESOR, cada docente quedaría limitado a una asignatura. Un profesor de Matemáticas que también da Tecnología quedaría fuera.',
        badTablePreview: {
          name: 'PROFESOR',
          cols: ['id_profesor (PK)', 'nombre', 'id_asignatura (FK) ❌'],
        },
      },
      {
        id: 'c',
        label: 'Poner id_profesor en ASIGNATURA',
        isCorrect: false,
        wrongTitle: 'Una asignatura solo tendría un profesor',
        wrongExplanation:
          'Si dos profesores comparten Matemáticas (desdoble), la columna solo guardaría el último y perderías al otro.',
        badTablePreview: {
          name: 'ASIGNATURA',
          cols: ['id_asignatura (PK)', 'nombre', 'id_profesor (FK) ❌'],
        },
      },
    ],
    successExplanation:
      'La tabla puente PROFESOR_ASIGNATURA resuelve el N:M y puede guardar el curso o las horas asignadas a cada pareja.',
  },
  {
    id: 'l4fk18',
    project: 'educacion',
    scenario: 'Educación: Curso y Aula de referencia (1:1)',
    description:
      'Cada curso tiene un aula de referencia y cada aula de referencia se asigna a un único curso.',
    entityA: 'Curso',
    entityB: 'Aula',
    relationVerb: 'usa como aula base',
    cardinality: '1:1',
    question: '¿Cómo garantizamos un aula por curso como máximo?',
    options: [
      {
        id: 'a',
        label: 'AULA con id_curso como FK única (o PK compartida)',
        isCorrect: true,
      },
      {
        id: 'b',
        label: 'AULA con id_curso como FK normal, sin UNIQUE',
        isCorrect: false,
        wrongTitle: 'Dos cursos podrían usar la misma aula base',
        wrongExplanation:
          'Sin unicidad, dos cursos podrían apuntar a la misma aula y el lunes tendrías dos grupos en 4B a la vez. Necesitas UNIQUE o PK compartida.',
        badTablePreview: {
          name: 'AULA',
          cols: ['id_aula (PK)', 'codigo', 'id_curso (FK) ❌'],
        },
      },
      {
        id: 'c',
        label: 'Una tabla puente CURSO_AULA',
        isCorrect: false,
        wrongTitle: 'En 1:1 no hace falta puente',
        wrongExplanation:
          'La tabla intermedia es para N:M. Aquí basta con una FK única en AULA (o en CURSO) para fijar la relación uno a uno.',
      },
    ],
    successExplanation:
      'El 1:1 se resuelve con una FK con restricción UNIQUE. AULA apunta a su curso y ningún aula puede quedar compartida entre dos grupos.',
  },
  {
    id: 'l4fk19',
    project: 'educacion',
    scenario: 'Educación: Examen con Preguntas (1:N)',
    description:
      'Cada examen incluye varias preguntas y cada pregunta pertenece a un único examen.',
    entityA: 'Examen',
    entityB: 'Pregunta',
    relationVerb: 'incluye',
    cardinality: '1:N',
    question: '¿Dónde va id_examen?',
    options: [
      {
        id: 'a',
        label: 'En la tabla PREGUNTA',
        isCorrect: true,
      },
      {
        id: 'b',
        label: 'En la tabla EXAMEN',
        isCorrect: false,
        wrongTitle: 'Solo cabría una pregunta por examen',
        wrongExplanation:
          'Con id_pregunta en EXAMEN, cada examen tendría una única pregunta. Los exámenes de 30 preguntas serían imposibles de guardar.',
        badTablePreview: {
          name: 'EXAMEN',
          cols: ['id_examen (PK)', 'fecha', 'id_pregunta (FK) ❌'],
        },
      },
      {
        id: 'c',
        label: 'En una tabla puente EXAMEN_PREGUNTA',
        isCorrect: false,
        wrongTitle: 'Una pregunta no se comparte entre exámenes',
        wrongExplanation:
          'Cada pregunta pertenece a un examen concreto: con id_examen en PREGUNTA ya tienes el 1:N sin tablas extra.',
      },
    ],
    successExplanation:
      'PREGUNTA lleva id_examen como FK y su propio id_pregunta como PK: el banco de preguntas queda ordenado por examen.',
  },
  {
    id: 'l4fk20',
    project: 'educacion',
    scenario: 'Educación: Alumno y Faltas de asistencia (1:N)',
    description:
      'Un alumno acumula muchas faltas y cada falta pertenece a un único alumno.',
    entityA: 'Alumno',
    entityB: 'Falta',
    relationVerb: 'registra',
    cardinality: '1:N',
    question: '¿Dónde va id_alumno?',
    options: [
      {
        id: 'a',
        label: 'En la tabla FALTA',
        isCorrect: true,
      },
      {
        id: 'b',
        label: 'En la tabla ALUMNO',
        isCorrect: false,
        wrongTitle: 'Solo guardarías la última falta',
        wrongExplanation:
          'Con id_falta en ALUMNO, cada alumno tendría una única falta registrada: la segunda borraría la primera y el tutor perdería el historial.',
        badTablePreview: {
          name: 'ALUMNO',
          cols: ['id_alumno (PK)', 'nombre', 'id_falta (FK) ❌'],
        },
      },
      {
        id: 'c',
        label: 'En una tabla puente ALUMNO_FALTA',
        isCorrect: false,
        wrongTitle: 'Una falta es de un solo alumno',
        wrongExplanation:
          'Una falta no se comparte: es un evento de una persona y una fecha. Basta con id_alumno en FALTA.',
      },
    ],
    successExplanation:
      'FALTA lleva id_alumno como FK (y su PK propia). Así el tutor consulta todas las faltas del trimestre sin perder ninguna.',
  },
];
