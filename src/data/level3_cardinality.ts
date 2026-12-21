import type { CardinalityChallenge } from '../types/dbquest';

/**
 * Nivel 3 — Cardinalidades: dos preguntas Sí/No por reto.
 * 18 retos repartidos entre RR. HH. (6), Salud (6) y E-commerce & Streaming (6).
 */
export const level3Challenges: CardinalityChallenge[] = [
  {
    id: 'l3c01',
    project: 'salud',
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
    project: 'ecommerce',
    scenario: 'Streaming: cada suscriptor tiene un único perfil principal.',
    entityA: 'Suscriptor',
    entityB: 'Perfil',
    relationVerb: 'posee',
    qAToB: '¿Un Suscriptor puede tener varios Perfiles principales?',
    ansAToB: false,
    qBToA: '¿Un Perfil puede ser de varios Suscriptores?',
    ansBToA: false,
    result: '1:1',
    explanation:
      'Un suscriptor tiene exactamente un perfil principal y un perfil pertenece a un solo suscriptor. Es una relación 1:1 (se resuelve con id_suscriptor como PK y FK a la vez en PERFIL_PRINCIPAL).',
    wrongExplanation:
      'Si un suscriptor tuviera varios perfiles principales habría datos personales repetidos; si un perfil fuera compartido, dos personas escribirían en la misma ficha. Ninguno de los dos lados admite varios.',
  },
  {
    id: 'l3c03',
    project: 'rrhh',
    scenario: 'RR. HH.: los empleados cursan varias formaciones y cada formación tiene muchos empleados.',
    entityA: 'Empleado',
    entityB: 'Curso',
    relationVerb: 'realiza',
    qAToB: '¿Un/a Empleado puede cursar varios Cursos?',
    ansAToB: true,
    qBToA: '¿Un Curso puede ser cursado por varios Empleados?',
    ansBToA: true,
    result: 'N:M',
    explanation:
      'Los dos lados admiten varios: es una relación N:M y necesita tabla intermedia FORMACION (id_empleado, id_curso) para no duplicar datos.',
    wrongExplanation:
      'Si solo un empleado pudiera cursar un curso, tendríamos que crear mil copias del curso. Comprueba ambos lados: aquí los dos dicen "sí, varios".',
  },
  {
    id: 'l3c04',
    project: 'ecommerce',
    scenario: 'E-commerce: un producto del catálogo está en varias categorías y una categoría agrupa muchos productos.',
    entityA: 'Producto',
    entityB: 'Categoria',
    relationVerb: 'se clasifica en',
    qAToB: '¿Un/a Producto puede estar en varias Categorías?',
    ansAToB: true,
    qBToA: '¿Una Categoría puede agrupar varios Productos?',
    ansBToA: true,
    result: 'N:M',
    explanation:
      'Un producto puede estar en varias categorías (Ofertas, Hogar, Regalos...) y una categoría agrupa muchos productos: N:M con tabla intermedia PRODUCTO_CATEGORIA.',
    wrongExplanation:
      'Si un producto solo pudiera tener una categoría, las ofertas cruzadas serían imposibles de modelar. Las dos respuestas son "sí": relación N:M.',
  },
  {
    id: 'l3c05',
    project: 'rrhh',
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
    project: 'ecommerce',
    scenario: 'E-commerce: un pedido contiene muchas líneas y cada línea pertenece a un pedido.',
    entityA: 'Pedido',
    entityB: 'LineaPedido',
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
    project: 'salud',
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
    project: 'rrhh',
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
    project: 'ecommerce',
    scenario: 'Streaming: una playlist contiene muchas canciones y una canción está en muchas playlists.',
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
    project: 'rrhh',
    scenario: 'RR. HH.: un formador imparte sesiones en varias aulas y cada aula acoge a varios formadores.',
    entityA: 'Formador',
    entityB: 'Aula',
    relationVerb: 'imparte en',
    qAToB: '¿Un Formador puede impartir en varias Aulas?',
    ansAToB: true,
    qBToA: '¿Un Aula puede ser usada por varios Formadores?',
    ansBToA: true,
    result: 'N:M',
    explanation:
      'Un formador da clase en distintas aulas (por horario) y un aula se usa con varios grupos y formadores a lo largo del día: N:M con tabla intermedia HORARIO_AULA (con día y hora).',
    wrongExplanation:
      'El horario real reparte aulas y formadores por franjas: si el aula fuera exclusiva de un formador, el resto de la empresa no podría usarla.',
  },
  {
    id: 'l3c11',
    project: 'rrhh',
    scenario: 'RR. HH.: un contrato genera muchas nóminas mensuales y cada nómina pertenece a un solo contrato.',
    entityA: 'Contrato',
    entityB: 'Nomina',
    relationVerb: 'genera',
    qAToB: '¿Un Contrato puede generar varias Nóminas?',
    ansAToB: true,
    qBToA: '¿Una Nómina puede pertenecer a varios Contratos?',
    ansBToA: false,
    result: '1:N',
    explanation:
      'Un contrato indefinido dura años y produce una nómina cada mes; cada nómina se emite bajo un único contrato: 1:N con id_contrato como FK en NOMINA.',
    wrongExplanation:
      'Si una nómina colgara de dos contratos, el mismo sueldo se imputaría dos veces en los informes de coste. La nómina siempre pertenece a un solo contrato.',
  },
  {
    id: 'l3c12',
    project: 'rrhh',
    scenario: 'RR. HH.: cada empleado ocupa un único puesto de trabajo y cada puesto lo ocupa un solo empleado.',
    entityA: 'Empleado',
    entityB: 'Puesto',
    relationVerb: 'ocupa',
    qAToB: '¿Un Empleado puede ocupar varios Puestos a la vez?',
    ansAToB: false,
    qBToA: '¿Un Puesto puede ser ocupado por varios Empleados?',
    ansBToA: false,
    result: '1:1',
    explanation:
      'Mientras el puesto esté asignado a una persona, la relación es 1:1: la forma limpia es poner id_empleado como FK única en PUESTO o compartir la PK en PUESTO_ASIGNADO.',
    wrongExplanation:
      'Aquí cada puesto tiene un único titular y cada empleado tiene un único puesto activo: si alguno de los lados pudiera repetirse, sería 1:N o N:M. Dos "no" = 1:1.',
  },
  {
    id: 'l3c13',
    project: 'salud',
    scenario: 'Hospital: un ingreso agrupa varias pruebas diagnósticas y cada prueba pertenece a un solo ingreso.',
    entityA: 'Ingreso',
    entityB: 'Prueba',
    relationVerb: 'incluye',
    qAToB: '¿Un Ingreso puede incluir varias Pruebas?',
    ansAToB: true,
    qBToA: '¿Una Prueba puede pertenecer a varios Ingresos?',
    ansBToA: false,
    result: '1:N',
    explanation:
      'Un ingreso hospitalario solicita analíticas, radiografías y ecografías; cada prueba se realiza dentro de un único ingreso: 1:N con id_ingreso como FK en PRUEBA.',
    wrongExplanation:
      'Si una prueba estuviera en dos ingresos a la vez, su coste se facturaría dos veces. Cada prueba cuelga de un solo episodio de ingreso.',
  },
  {
    id: 'l3c14',
    project: 'salud',
    scenario: 'Clínica: cada paciente tiene un único historial clínico y cada historial es de un solo paciente.',
    entityA: 'Paciente',
    entityB: 'Historial',
    relationVerb: 'tiene',
    qAToB: '¿Un Paciente puede tener varios Historiales?',
    ansAToB: false,
    qBToA: '¿Un Historial puede ser de varios Pacientes?',
    ansBToA: false,
    result: '1:1',
    explanation:
      'Un paciente tiene un solo historial clínico y un historial no se comparte: 1:1. Se resuelve con id_paciente como PK y FK en HISTORIAL, o directamente como columnas clínicas de PACIENTE.',
    wrongExplanation:
      'Si un paciente tuviera dos historiales habría datos clínicos repartidos; si un historial fuera de dos personas, mezclaríamos diagnósticos. Ninguno de los dos lados admite varios.',
  },
  {
    id: 'l3c15',
    project: 'salud',
    scenario: 'Hospital: una planta tiene muchas habitaciones y cada habitación está en una sola planta.',
    entityA: 'Planta',
    entityB: 'Habitacion',
    relationVerb: 'agrupa',
    qAToB: '¿Una Planta puede agrupar varias Habitaciones?',
    ansAToB: true,
    qBToA: '¿Una Habitación puede estar en varias Plantas?',
    ansBToA: false,
    result: '1:N',
    explanation:
      'Cada planta reparte N habitaciones por pasillo y cada habitación está físicamente en una única planta: 1:N con id_planta como FK en HABITACION.',
    wrongExplanation:
      'Una habitación no puede estar a la vez en la planta 2 y en la 5: la FK va en HABITACION y apunta a una sola planta.',
  },
  {
    id: 'l3c16',
    project: 'salud',
    scenario: 'Hospital: un médico cubre varios turnos y un turno puede ser cubierto por varios médicos.',
    entityA: 'Médico',
    entityB: 'Turno',
    relationVerb: 'cubre',
    qAToB: '¿Un Médico puede cubrir varios Turnos?',
    ansAToB: true,
    qBToA: '¿Un Turno puede ser cubierto por varios Médicos?',
    ansBToA: true,
    result: 'N:M',
    explanation:
      'Un médico entra en muchas guardias y en cada guardia de noche hay varios médicos de refuerzo: N:M con tabla intermedia CUADRO_TURNO (id_medico, id_turno, fecha).',
    wrongExplanation:
      'Si un turno solo tuviera un médico, no habría guardias compartidas; si un médico solo tuviera un turno, nadie podría hacer guardias. Ambos lados admiten varios: N:M.',
  },
  {
    id: 'l3c17',
    project: 'ecommerce',
    scenario: 'Streaming: un suscriptor acumula muchas reproducciones y cada reproducción es de un único suscriptor.',
    entityA: 'Suscriptor',
    entityB: 'Reproduccion',
    relationVerb: 'genera',
    qAToB: '¿Un Suscriptor puede generar varias Reproducciones?',
    ansAToB: true,
    qBToA: '¿Una Reproducción puede pertenecer a varios Suscriptores?',
    ansBToA: false,
    result: '1:N',
    explanation:
      'Cada visualización de un título es una fila de REPRODUCCION ligada a un único suscriptor: 1:N con id_suscriptor como FK en REPRODUCCION.',
    wrongExplanation:
      'Una reproducción es un evento individual: no se comparte entre suscriptores. Cada fila pertenece a una sola persona.',
  },
  {
    id: 'l3c18',
    project: 'ecommerce',
    scenario: 'Tienda online: un pedido se paga con un único método de pago y cada método se usa en muchos pedidos.',
    entityA: 'MetodoPago',
    entityB: 'Pedido',
    relationVerb: 'se usa en',
    qAToB: '¿Un Método de Pago puede usarse en varios Pedidos?',
    ansAToB: true,
    qBToA: '¿Un Pedido puede usar varios Métodos de Pago a la vez?',
    ansBToA: false,
    result: '1:N',
    explanation:
      'La tarjeta guardada del cliente se usa en muchos pedidos, pero cada pedido se cobra con un único método: 1:N con id_metodo_pago como FK en PEDIDO.',
    wrongExplanation:
      'Si un pedido pudiera llevar varios métodos en la misma columna, violarías 1FN. Aquí cada pedido tiene un único método y cada método se repite en muchos pedidos.',
  },
];
