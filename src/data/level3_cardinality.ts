import type { CardinalityChallenge } from '../types/dbquest';

/**
 * Nivel 3 — Cardinalidades: dos preguntas Sí/No por reto.
 * 10 retos con relaciones reales.
 */
export const level3Challenges: CardinalityChallenge[] = [
  {
    id: 'l3c01',
    scenario: 'Clínica veterinaria: cada mascota pertenece a un cliente.',
    entityA: 'Cliente',
    entityB: 'Mascota',
    relationVerb: 'tiene',
    qAToB: '¿Un/a Cliente puede tener varias Mascotas?',
    ansAToB: true,
    qBToA: '¿Una Mascota puede pertenecer a varios Clientes a la vez?',
    ansBToA: false,
    result: '1:N',
    explanation:
      'Un cliente puede tener N mascotas, pero cada mascota tiene un único titular. La FK id_cliente va en MASCOTA y la cardinalidad es 1:N (Cliente → Mascota).',
    wrongExplanation:
      'Fíjate en los extremos: el cliente sí acumula mascotas, pero una mascota no puede estar "repartida" entre varios dueños: tendríamos duplicados y quién paga la factura.',
  },
  {
    id: 'l3c02',
    scenario: 'Red social: cada usuario tiene un único perfil público.',
    entityA: 'Usuario',
    entityB: 'Perfil',
    relationVerb: 'posee',
    qAToB: '¿Un/a Usuario puede tener varios Perfiles?',
    ansAToB: false,
    qBToA: '¿Un Perfil puede ser de varios Usuarios?',
    ansBToA: false,
    result: '1:1',
    explanation:
      'Un usuario tiene exactamente un perfil y un perfil pertenece a un solo usuario. Es una relación 1:1 (se puede resolver con id_usuario como PK y FK a la vez en PERFIL).',
    wrongExplanation:
      'Si un usuario tuviera varios perfiles habría datos personales repetidos; si un perfil fuera compartido, dos personas escribirían en la misma biografía. Ninguno de los dos lados admite varios.',
  },
  {
    id: 'l3c03',
    scenario: 'Instituto: los alumnos cursan varias asignaturas y cada asignatura tiene muchos alumnos.',
    entityA: 'Alumno',
    entityB: 'Asignatura',
    relationVerb: 'cursa',
    qAToB: '¿Un/a Alumno puede cursar varias Asignaturas?',
    ansAToB: true,
    qBToA: '¿Una Asignatura puede ser cursada por varios Alumnos?',
    ansBToA: true,
    result: 'N:M',
    explanation:
      'Los dos lados admiten varios: es una relación N:M y necesita tabla intermedia MATRICULA (id_alumno, id_asignatura) para no duplicar datos.',
    wrongExplanation:
      'Si solo un alumno pudiera cursar una asignatura, tendríamos que crear mil copias de la asignatura. Comprueba ambos lados: aquí los dos dicen "sí, varios".',
  },
  {
    id: 'l3c04',
    scenario: 'Editorial: un autor escribe varios libros y un libro puede tener varios autores.',
    entityA: 'Autor',
    entityB: 'Libro',
    relationVerb: 'escribe',
    qAToB: '¿Un/a Autor puede escribir varios Libros?',
    ansAToB: true,
    qBToA: '¿Un Libro puede tener varios Autores?',
    ansBToA: true,
    result: 'N:M',
    explanation:
      'Un autor publica muchos libros y las obras colectivas tienen varios autores: N:M con tabla intermedia AUTOR_LIBRO (o EDICION_AUTO).',
    wrongExplanation:
      'Si un libro solo pudiera tener un autor, las antologías serían imposibles de modelar. Las dos respuestas son "sí": relación N:M.',
  },
  {
    id: 'l3c05',
    scenario: 'RR. HH.: un departamento tiene muchos empleados y cada empleado trabaja en un departamento.',
    entityA: 'Departamento',
    entityB: 'Empleado',
    relationVerb: 'agrupa a',
    qAToB: '¿Un Departamento puede tener varios Empleados?',
    ansAToB: true,
    qBToA: '¿Un Empleado puede pertenecer a varios Departamentos a la vez?',
    ansBToA: false,
    result: '1:N',
    explanation:
      'El departamento acumula N empleados, pero cada empleado tiene un único departamento activo: 1:N con id_departamento como FK en EMPLEADO.',
    wrongExplanation:
      'Si un empleado estuviera en dos departamentos a la vez, ¿de cuál cobraría el presupuesto? La ficha del empleado cuelga de un solo departamento.',
  },
  {
    id: 'l3c06',
    scenario: 'E-commerce: un pedido contiene muchas líneas y cada línea pertenece a un pedido.',
    entityA: 'Pedido',
    entityB: 'LíneaPedido',
    relationVerb: 'contiene',
    qAToB: '¿Un Pedido puede contener varias Líneas de Pedido?',
    ansAToB: true,
    qBToA: '¿Una Línea de Pedido puede pertenecer a varios Pedidos?',
    ansBToA: false,
    result: '1:N',
    explanation:
      'El pedido cabecera agrupa N líneas, y cada línea vive dentro de un único pedido: 1:N con id_pedido como FK en LINEA_PEDIDO.',
    wrongExplanation:
      'Si una línea perteneciera a dos pedidos, el mismo producto facturado aparecería cobrado dos veces. La línea siempre cuelga de un solo pedido.',
  },
  {
    id: 'l3c07',
    scenario: 'Hospital: un médico atiende a muchos pacientes y un paciente puede ser atendido por varios médicos.',
    entityA: 'Médico',
    entityB: 'Paciente',
    relationVerb: 'atiende',
    qAToB: '¿Un Médico puede atender a varios Pacientes?',
    ansAToB: true,
    qBToA: '¿Un Paciente puede ser atendido por varios Médicos?',
    ansBToA: true,
    result: 'N:M',
    explanation:
      'El médico atiende a N pacientes y el paciente pasa por varios servicios: N:M resuelta con la tabla intermedia CONSULTA (con fecha y diagnóstico).',
    wrongExplanation:
      'Si cada paciente solo pudiera ver a un médico, no habría derivaciones ni segundas opiniones. Los dos lados admiten varios: N:M.',
  },
  {
    id: 'l3c08',
    scenario: 'RR. HH.: un empleado acumula muchas ausencias y cada ausencia es de un solo empleado.',
    entityA: 'Empleado',
    entityB: 'Ausencia',
    relationVerb: 'registra',
    qAToB: '¿Un Empleado puede tener varias Ausencias?',
    ansAToB: true,
    qBToA: '¿Una Ausencia puede pertenecer a varios Empleados?',
    ansBToA: false,
    result: '1:N',
    explanation:
      'El empleado acumula N ausencias (vacaciones, bajas, permisos) y cada registro pertenece a una única persona: 1:N con id_empleado como FK en AUSENCIA.',
    wrongExplanation:
      'Si una ausencia fuera compartida, los días descontados se aplicarían a dos nóminas distintas: cada registro cuelga de un solo empleado.',
  },
  {
    id: 'l3c09',
    scenario: 'Música: una playlist contiene muchas canciones y una canción está en muchas playlists.',
    entityA: 'Playlist',
    entityB: 'Canción',
    relationVerb: 'incluye',
    qAToB: '¿Una Playlist puede incluir varias Canciones?',
    ansAToB: true,
    qBToA: '¿Una Canción puede estar en varias Playlists?',
    ansBToA: true,
    result: 'N:M',
    explanation:
      'La playlist lista N canciones y la misma canción aparece en infinitas playlists: N:M con tabla intermedia PLAYLIST_CANCION (posicion, orden).',
    wrongExplanation:
      'Si una canción solo pudiera estar en una playlist, tendríamos que duplicar el archivo por cada lista. Ambos lados admiten varios: N:M.',
  },
  {
    id: 'l3c10',
    scenario: 'Escuela: el profesor imparte tutoría en un aula y el aula acoge a varios grupos.',
    entityA: 'Profesor',
    entityB: 'Aula',
    relationVerb: 'imparte en',
    qAToB: '¿Un Profesor puede impartir en varias Aulas?',
    ansAToB: true,
    qBToA: '¿Un Aula puede ser usada por varios Profesores?',
    ansBToA: true,
    result: 'N:M',
    explanation:
      'Un profesor da clase en distintas aulas (por horario) y un aula se usa con varios grupos y profesores a lo largo del día: N:M con tabla intermedia HORARIO_AULA (con día y hora).',
    wrongExplanation:
      'El horario real reparte aulas y profesores por franjas: si el aula fuera exclusiva de un profesor, el resto del centro no podría usarla.',
  },
];
