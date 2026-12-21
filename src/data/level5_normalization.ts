import type { NormalizationChallenge } from '../types/dbquest';

/**
 * Nivel 5 — Caza el desastre: 1FN, 2FN y 3FN.
 * 20 retos repartidos entre RR. HH. (5), Salud (5), E-commerce & Streaming (5)
 * y Educación (5).
 */
export const level5Challenges: NormalizationChallenge[] = [
  {
    id: 'l5n01',
    project: 'rrhh',
    scenario:
      'RR. HH.: la ficha de un empleado guarda todos sus teléfonos en una sola celda.',
    tableName: 'EMPLEADOS_CONTACTO',
    columns: ['id_empleado', 'nombre', 'telefonos', 'email'],
    rows: [
      ['E-01', 'Marta López', '600111222, 913445566', 'marta@empresa.com'],
      ['E-02', 'Jorge Ruiz', '600333444', 'jorge@empresa.com'],
      ['E-03', 'Rosa Cano', '600555666, 600777888, 912001122', 'rosa@empresa.com'],
      ['E-04', 'Iván Serra', '600999000', 'ivan@empresa.com'],
    ],
    problemColIndex: 2,
    brokenNF: '1FN',
    explanation:
      'La columna telefonos viola la Primera Forma Normal: un valor atómico por celda. Con comas no puedes buscar por número, añadir un teléfono sin reescribir la celda ni crear una FK a una tabla TELEFONOS.',
    fixedTables: [
      { name: 'EMPLEADOS', cols: ['id_empleado (PK)', 'nombre', 'email'] },
      { name: 'TELEFONOS', cols: ['id_telefono (PK)', 'id_empleado (FK)', 'numero', 'tipo'] },
    ],
  },
  {
    id: 'l5n02',
    project: 'rrhh',
    scenario:
      'RR. HH.: un empleado puede hacer varios cursos y cada uno en una columna distinta.',
    tableName: 'FORMACION_EMPLEADO',
    columns: ['id_empleado', 'nombre', 'curso1', 'curso2', 'curso3'],
    rows: [
      ['E-01', 'Marta López', 'Prevención', 'Excel avanzado', ''],
      ['E-02', 'Jorge Ruiz', 'SQL básico', 'Prevención', 'Inglés B2'],
      ['E-03', 'Rosa Cano', 'Liderazgo', '', ''],
      ['E-04', 'Iván Serra', 'Prevención', 'SQL básico', ''],
    ],
    problemColIndex: 2,
    brokenNF: '1FN',
    explanation:
      'curso1, curso2 y curso3 violan 1FN: los nombres de columna son datos en sí mismos. Si un empleado hace cuatro cursos hay que alterar el esquema, y buscar "quién hizo Prevención" exige revisar tres columnas.',
    fixedTables: [
      { name: 'EMPLEADOS', cols: ['id_empleado (PK)', 'nombre'] },
      { name: 'FORMACION', cols: ['id_empleado (FK)', 'id_curso (FK)', 'fecha_fin'] },
    ],
  },
  {
    id: 'l5n03',
    project: 'rrhh',
    scenario:
      'RR. HH.: en DETALLES_NOMINA se repite el nombre del empleado en cada línea de concepto.',
    tableName: 'DETALLES_NOMINA',
    columns: ['id_nomina', 'id_empleado', 'nombre_empleado', 'concepto', 'importe'],
    rows: [
      ['N-100', 'E-01', 'Marta López', 'Salario base', '2000.00'],
      ['N-100', 'E-01', 'Marta López', 'Plus transporte', '80.00'],
      ['N-100', 'E-01', 'Marta López', 'Retención IRPF', '-310.00'],
      ['N-101', 'E-02', 'Jorge Ruiz', 'Salario base', '2583.33'],
    ],
    problemColIndex: 2,
    brokenNF: '2FN',
    explanation:
      'La PK es la compuesta (id_nomina, concepto). nombre_empleado depende solo de id_empleado, no del concepto completo: dependencia parcial = violación de la Segunda Forma Normal. Cambiar el nombre obliga a tocar todas las líneas de su nómina.',
    fixedTables: [
      { name: 'NOMINAS', cols: ['id_nomina (PK)', 'id_empleado (FK)', 'periodo'] },
      { name: 'EMPLEADOS', cols: ['id_empleado (PK)', 'nombre'] },
      { name: 'LINEAS_NOMINA', cols: ['id_nomina (PK,FK)', 'concepto (PK)', 'importe'] },
    ],
  },
  {
    id: 'l5n04',
    project: 'salud',
    scenario:
      'Salud: cada ingreso guarda los resultados de sus pruebas y repite el nombre del paciente en cada fila.',
    tableName: 'RESULTADOS_INGRESO',
    columns: ['id_ingreso', 'id_prueba', 'resultado', 'nombre_paciente', 'fecha_ingreso'],
    rows: [
      ['I-10', 'Glucosa', '92', 'Javier Soto', '2025-11-03'],
      ['I-10', 'Hemoglobina', '14,1', 'Javier Soto', '2025-11-03'],
      ['I-11', 'Glucosa', '105', 'Rosa Gil', '2025-11-05'],
      ['I-11', 'Colesterol', '190', 'Rosa Gil', '2025-11-05'],
    ],
    problemColIndex: 3,
    brokenNF: '2FN',
    explanation:
      'La PK es compuesta (id_ingreso, id_prueba). nombre_paciente y fecha_ingreso dependen solo de id_ingreso, no de la prueba: dependencia parcial = violación de 2FN. Si se corrige un nombre mal escrito habría que tocar todas las filas de su ingreso.',
    fixedTables: [
      { name: 'INGRESOS', cols: ['id_ingreso (PK)', 'id_paciente (FK)', 'fecha_ingreso'] },
      { name: 'RESULTADOS', cols: ['id_ingreso (PK,FK)', 'id_prueba (PK,FK)', 'resultado'] },
      { name: 'PACIENTES', cols: ['id_paciente (PK)', 'nombre'] },
    ],
  },
  {
    id: 'l5n05',
    project: 'rrhh',
    scenario:
      'RR. HH.: la nómina lleva el nombre y el presupuesto del departamento dentro de cada registro.',
    tableName: 'NOMINAS',
    columns: ['id_nomina', 'id_empleado', 'id_departamento', 'nombre_departamento', 'presupuesto_departamento', 'bruto'],
    rows: [
      ['N-01', 'E-01', 'D-01', 'Ventas', '120000', '24000'],
      ['N-02', 'E-04', 'D-01', 'Ventas', '120000', '22000'],
      ['N-03', 'E-02', 'D-02', 'IT', '250000', '31000'],
      ['N-04', 'E-03', 'D-02', 'IT', '250000', '26500'],
    ],
    problemColIndex: 3,
    brokenNF: '3FN',
    explanation:
      'nombre_departamento y presupuesto_departamento dependen de id_departamento, no de la PK id_nomina: dependencia transitiva (PK → id_departamento → nombre). Cambiar el presupuesto de Ventas obliga a reescribir todas sus nóminas.',
    fixedTables: [
      { name: 'NOMINAS', cols: ['id_nomina (PK)', 'id_empleado (FK)', 'id_departamento (FK)', 'bruto'] },
      { name: 'DEPARTAMENTOS', cols: ['id_departamento (PK)', 'nombre', 'presupuesto'] },
    ],
  },
  {
    id: 'l5n06',
    project: 'salud',
    scenario:
      'Salud: la tabla CITAS repite la especialidad del médico y la planta donde está ubicada en cada cita.',
    tableName: 'CITAS',
    columns: ['id_cita', 'id_paciente', 'id_medico', 'especialidad_medico', 'planta_especialidad', 'fecha'],
    rows: [
      ['C-01', 'P-01', 'M-01', 'Cardiología', '2', '2025-11-10'],
      ['C-02', 'P-02', 'M-02', 'Cardiología', '2', '2025-11-10'],
      ['C-03', 'P-03', 'M-03', 'Traumatología', '4', '2025-11-11'],
      ['C-04', 'P-01', 'M-04', 'Pediatría', '1', '2025-11-11'],
    ],
    problemColIndex: 4,
    brokenNF: '3FN',
    explanation:
      'planta_especialidad depende de la especialidad del médico, no de la cita: transitividad PK → id_medico → especialidad → planta. Si Cardiología se muda a la planta 3, habría que actualizar cientos de citas históricas.',
    fixedTables: [
      { name: 'CITAS', cols: ['id_cita (PK)', 'id_paciente (FK)', 'id_medico (FK)', 'fecha'] },
      { name: 'MEDICOS', cols: ['id_medico (PK)', 'nombre', 'id_especialidad (FK)'] },
      { name: 'ESPECIALIDADES', cols: ['id_especialidad (PK)', 'nombre', 'planta'] },
    ],
  },
  {
    id: 'l5n07',
    project: 'ecommerce',
    scenario:
      'E-commerce: en la tabla CLIENTES, el código postal y la ciudad viven junto a la dirección de envío.',
    tableName: 'CLIENTES',
    columns: ['id_cliente', 'nombre', 'calle', 'cp', 'ciudad', 'provincia'],
    rows: [
      ['C-01', 'Lucía García', 'Mayor 12', '28013', 'Madrid', 'Madrid'],
      ['C-02', 'Jorge Ruiz', 'Sol 4', '28013', 'Madrid', 'Madrid'],
      ['C-03', 'Rosa Cano', 'Castillo 8', '46003', 'Valencia', 'Valencia'],
      ['C-04', 'Iván Serra', 'Playa 21', '08018', 'Barcelona', 'Barcelona'],
    ],
    problemColIndex: 5,
    brokenNF: '3FN',
    explanation:
      'provincia depende de la ciudad y el cp, no del id_cliente: transitividad. Guardar provincia en cada cliente duplica el dato en todas las filas de Madrid y obliga a correcciones masivas cuando un código postal cambia de provincia.',
    fixedTables: [
      { name: 'CLIENTES', cols: ['id_cliente (PK)', 'nombre', 'calle', 'cp', 'id_ciudad (FK)'] },
      { name: 'CIUDADES', cols: ['id_ciudad (PK)', 'nombre', 'cp', 'provincia'] },
    ],
  },
  {
    id: 'l5n08',
    project: 'rrhh',
    scenario:
      'RR. HH.: los turnos de la fábrica guardan el sueldo base del empleado en cada turno registrado.',
    tableName: 'TURNOS',
    columns: ['id_turno', 'id_empleado', 'nombre_empleado', 'sueldo_base', 'fecha', 'horas', 'centro'],
    rows: [
      ['T-101', 'E-01', 'Marta López', '2000.00', '2025-11-03', '8', 'Planta Norte'],
      ['T-102', 'E-01', 'Marta López', '2000.00', '2025-11-04', '8', 'Planta Norte'],
      ['T-103', 'E-02', 'Jorge Ruiz', '2583.33', '2025-11-03', '6', 'Planta Sur'],
      ['T-104', 'E-03', 'Rosa Cano', '2208.33', '2025-11-05', '8', 'Planta Sur'],
    ],
    problemColIndex: 2,
    brokenNF: '2FN',
    explanation:
      'PK compuesta (id_turno, fecha): nombre_empleado y sueldo_base dependen solo de id_empleado (dependencia parcial). Además sueldo_base repetido por turno es una bomba de redundancia: una subida de sueldo exigiría tocar todos los turnos históricos.',
    fixedTables: [
      { name: 'TURNOS', cols: ['id_turno (PK)', 'id_empleado (FK)', 'fecha', 'horas', 'centro'] },
      { name: 'EMPLEADOS', cols: ['id_empleado (PK)', 'nombre', 'sueldo_base'] },
    ],
  },
  {
    id: 'l5n09',
    project: 'salud',
    scenario:
      'Salud: la tabla de pacientes guarda todas las alergias en una sola celda separadas por comas.',
    tableName: 'ALERGIAS_PACIENTE',
    columns: ['id_paciente', 'nombre', 'alergias', 'grupo_sanguineo'],
    rows: [
      ['P-01', 'Javier Soto', 'Penicilina, Polen', 'A+'],
      ['P-02', 'Rosa Gil', 'Lactosa', 'O-'],
      ['P-03', 'Ana Soto', 'Penicilina, Frutos secos, Ibuprofeno', 'B+'],
      ['P-04', 'Mario Gil', '', 'AB+'],
    ],
    problemColIndex: 2,
    brokenNF: '1FN',
    explanation:
      'La columna alergias guarda varios valores en una celda: viola 1FN. En una BD clínica es peligroso: no puedes consultar "quién es alérgico a penicilina" con un WHERE fiable ni guardar la gravedad de cada alergia.',
    fixedTables: [
      { name: 'PACIENTES', cols: ['id_paciente (PK)', 'nombre', 'grupo_sanguineo'] },
      { name: 'ALERGIAS', cols: ['id_paciente (PK,FK)', 'sustancia (PK)', 'gravedad'] },
    ],
  },
  {
    id: 'l5n10',
    project: 'salud',
    scenario:
      'Salud: la tabla de citas con médicos repite el nombre del médico en cada fila de la cita.',
    tableName: 'CITAS_MEDICO',
    columns: ['id_cita', 'id_medico', 'nombre_medico', 'diagnostico', 'fecha'],
    rows: [
      ['C-01', 'M-01', 'Elena García', 'Gripe', '2025-11-10'],
      ['C-01', 'M-02', 'Javier García', 'Revisión', '2025-11-10'],
      ['C-02', 'M-01', 'Elena García', 'Arritmia', '2025-11-11'],
      ['C-03', 'M-03', 'Pablo Sanz', 'Esguince', '2025-11-12'],
    ],
    problemColIndex: 2,
    brokenNF: '2FN',
    explanation:
      'La PK es compuesta (id_cita, id_medico). nombre_medico depende solo de id_medico, no de la cita completa: dependencia parcial = violación de 2FN. Si un médico cambia de apellido habría que reescribir todas sus citas.',
    fixedTables: [
      { name: 'CITAS', cols: ['id_cita (PK)', 'diagnostico', 'fecha'] },
      { name: 'CITAS_MEDICO', cols: ['id_cita (PK,FK)', 'id_medico (PK,FK)'] },
      { name: 'MEDICOS', cols: ['id_medico (PK)', 'nombre'] },
    ],
  },
  {
    id: 'l5n11',
    project: 'salud',
    scenario:
      'Salud: la ficha del paciente lleva el nombre y la especialidad de su médico de cabecera.',
    tableName: 'PACIENTES',
    columns: ['id_paciente', 'nombre', 'id_medico', 'nombre_medico', 'especialidad_medico', 'telefono'],
    rows: [
      ['P-01', 'Javier Soto', 'M-01', 'Elena García', 'Cardiología', '600111222'],
      ['P-02', 'Rosa Gil', 'M-01', 'Elena García', 'Cardiología', '600333444'],
      ['P-03', 'Ana Soto', 'M-02', 'Pablo Sanz', 'Traumatología', '600555666'],
      ['P-04', 'Mario Gil', 'M-02', 'Pablo Sanz', 'Traumatología', '600777888'],
    ],
    problemColIndex: 4,
    brokenNF: '3FN',
    explanation:
      'nombre_medico y especialidad_medico dependen de id_medico, no del paciente: dependencia transitiva PK → id_medico → datos del médico. Si la doctora García cambia de especialidad habría que actualizar a todos sus pacientes.',
    fixedTables: [
      { name: 'PACIENTES', cols: ['id_paciente (PK)', 'nombre', 'telefono', 'id_medico (FK)'] },
      { name: 'MEDICOS', cols: ['id_medico (PK)', 'nombre', 'especialidad'] },
    ],
  },
  {
    id: 'l5n12',
    project: 'ecommerce',
    scenario:
      'E-commerce: el pedido guarda todos sus productos en una sola celda con comas.',
    tableName: 'PEDIDOS',
    columns: ['id_pedido', 'id_cliente', 'productos', 'total'],
    rows: [
      ['P-100', 'C-01', 'Teclado, Ratón', '48.90'],
      ['P-101', 'C-02', 'Monitor 24"', '149.00'],
      ['P-102', 'C-03', 'Funda, Cargador, Cables', '35.50'],
      ['P-103', 'C-04', 'Teclado', '29.90'],
    ],
    problemColIndex: 2,
    brokenNF: '1FN',
    explanation:
      'La columna productos agrupa varios valores: viola 1FN. No puedes saber cuántas unidades de cada producto se vendieron, no hay FK a PRODUCTOS ni forma de aplicar el precio histórico de cada línea.',
    fixedTables: [
      { name: 'PEDIDOS', cols: ['id_pedido (PK)', 'id_cliente (FK)', 'total'] },
      { name: 'LINEA_PEDIDO', cols: ['id_pedido (PK,FK)', 'id_producto (PK,FK)', 'cantidad', 'precio'] },
      { name: 'PRODUCTOS', cols: ['id_producto (PK)', 'nombre', 'precio'] },
    ],
  },
  {
    id: 'l5n13',
    project: 'ecommerce',
    scenario:
      'E-commerce: la línea de pedido repite el nombre del producto en cada venta.',
    tableName: 'LINEAS_PEDIDO',
    columns: ['id_pedido', 'id_producto', 'nombre_producto', 'precio_producto', 'cantidad'],
    rows: [
      ['P-100', 'PROD-1', 'Teclado inalámbrico', '29.90', '1'],
      ['P-100', 'PROD-2', 'Ratón óptico', '9.50', '2'],
      ['P-101', 'PROD-1', 'Teclado inalámbrico', '29.90', '1'],
      ['P-102', 'PROD-3', 'Monitor 24"', '149.00', '1'],
    ],
    problemColIndex: 2,
    brokenNF: '2FN',
    explanation:
      'La PK es compuesta (id_pedido, id_producto). nombre_producto depende solo de id_producto, no del pedido completo: dependencia parcial = violación de 2FN. El nombre debe vivir en PRODUCTOS; en la línea solo interesa el precio unitario del momento de la compra.',
    fixedTables: [
      { name: 'LINEA_PEDIDO', cols: ['id_pedido (PK,FK)', 'id_producto (PK,FK)', 'cantidad', 'precio_unitario'] },
      { name: 'PRODUCTOS', cols: ['id_producto (PK)', 'nombre', 'precio_actual'] },
    ],
  },
  {
    id: 'l5n14',
    project: 'ecommerce',
    scenario:
      'E-commerce: el envío guarda el teléfono del transportista en cada pedido enviado.',
    tableName: 'ENVIOS',
    columns: ['id_envio', 'id_pedido', 'transportista', 'tel_transportista', 'fecha_entrega'],
    rows: [
      ['E-01', 'P-100', 'SEUR', '902111222', '2025-11-12'],
      ['E-02', 'P-101', 'Correos Express', '902333444', '2025-11-12'],
      ['E-03', 'P-102', 'SEUR', '902111222', '2025-11-13'],
      ['E-04', 'P-103', 'DHL', '902555666', '2025-11-14'],
    ],
    problemColIndex: 3,
    brokenNF: '3FN',
    explanation:
      'tel_transportista depende de transportista, no de id_envio: transitividad PK → transportista → teléfono. Si SEUR cambia de número, habría que actualizar cientos de envíos históricos y los antiguos quedarían con el teléfono viejo.',
    fixedTables: [
      { name: 'ENVIOS', cols: ['id_envio (PK)', 'id_pedido (FK)', 'id_transportista (FK)', 'fecha_entrega'] },
      { name: 'TRANSPORTISTAS', cols: ['id_transportista (PK)', 'nombre', 'telefono'] },
    ],
  },
  {
    id: 'l5n15',
    project: 'ecommerce',
    scenario:
      'Streaming: cada suscripción repite el precio y las pantallas del plan contratado.',
    tableName: 'SUSCRIPCIONES',
    columns: ['id_suscripcion', 'id_usuario', 'plan', 'precio_plan', 'pantallas_plan', 'fecha_alta'],
    rows: [
      ['S-01', 'U-10', 'Básico', '6.99', '1', '2025-01-12'],
      ['S-02', 'U-11', 'Familiar', '12.99', '4', '2025-02-03'],
      ['S-03', 'U-12', 'Básico', '6.99', '1', '2025-03-20'],
      ['S-04', 'U-13', 'Premium', '17.99', '6', '2025-04-05'],
    ],
    problemColIndex: 3,
    brokenNF: '3FN',
    explanation:
      'precio_plan y pantallas_plan dependen del plan, no de la suscripción: transitividad PK → plan → precio. Si el plan Familiar sube de precio habría que reescribir todas las suscripciones y los históricos se contaminarían.',
    fixedTables: [
      { name: 'SUSCRIPCIONES', cols: ['id_suscripcion (PK)', 'id_usuario (FK)', 'id_plan (FK)', 'fecha_alta'] },
      { name: 'PLANES', cols: ['id_plan (PK)', 'nombre', 'precio', 'pantallas'] },
    ],
  },
  {
    id: 'l5n16',
    project: 'educacion',
    scenario:
      'Educación: la ficha del alumno guarda todas las fechas de falta en una sola celda.',
    tableName: 'FALTAS_ASISTENCIA',
    columns: ['id_alumno', 'nombre', 'fechas_falta', 'total'],
    rows: [
      ['A-01', 'Lucía García', '2024-11-03, 2024-11-04', '2'],
      ['A-02', 'Mario Gil', '2024-10-21', '1'],
      ['A-03', 'Ana Soto', '2024-11-05, 2024-11-06, 2024-11-12', '3'],
      ['A-04', 'Pablo Ruiz', '', '0'],
    ],
    problemColIndex: 2,
    brokenNF: '1FN',
    explanation:
      'La columna fechas_falta guarda varios valores en una celda: viola 1FN. No puedes justificar una falta concreta, contar por mes ni avisar al tutor de un día puntual con un WHERE fiable.',
    fixedTables: [
      { name: 'ALUMNOS', cols: ['id_alumno (PK)', 'nombre'] },
      { name: 'FALTAS', cols: ['id_falta (PK)', 'id_alumno (FK)', 'fecha', 'justificada'] },
    ],
  },
  {
    id: 'l5n17',
    project: 'educacion',
    scenario:
      'Educación: la tabla de notas repite el nombre del alumno en cada evaluación.',
    tableName: 'NOTAS',
    columns: ['id_matricula', 'evaluacion', 'nombre_alumno', 'nota', 'fecha'],
    rows: [
      ['M-01', '1ª', 'Lucía García', '7.5', '2024-12-10'],
      ['M-01', '2ª', 'Lucía García', '8.0', '2025-03-20'],
      ['M-02', '1ª', 'Mario Gil', '6.0', '2024-12-10'],
      ['M-03', '1ª', 'Ana Soto', '9.0', '2024-12-10'],
    ],
    problemColIndex: 2,
    brokenNF: '2FN',
    explanation:
      'La PK es compuesta (id_matricula, evaluacion). nombre_alumno depende de la matrícula, no de la evaluación: dependencia parcial = violación de 2FN. Si se corrige el nombre habría que tocar todas sus notas.',
    fixedTables: [
      { name: 'MATRICULAS', cols: ['id_matricula (PK)', 'id_alumno (FK)', 'id_asignatura (FK)'] },
      { name: 'NOTAS', cols: ['id_matricula (PK,FK)', 'evaluacion (PK)', 'nota', 'fecha'] },
      { name: 'ALUMNOS', cols: ['id_alumno (PK)', 'nombre'] },
    ],
  },
  {
    id: 'l5n18',
    project: 'educacion',
    scenario:
      'Educación: cada matrícula repite el nombre y las horas de la asignatura.',
    tableName: 'MATRICULAS',
    columns: ['id_matricula', 'id_alumno', 'id_asignatura', 'nombre_asignatura', 'horas', 'curso'],
    rows: [
      ['M-01', 'A-01', 'MAT-3E', 'Matemáticas', '4', '2024/25'],
      ['M-02', 'A-02', 'MAT-3E', 'Matemáticas', '4', '2024/25'],
      ['M-03', 'A-03', 'LEN-3E', 'Lengua', '4', '2024/25'],
      ['M-04', 'A-04', 'TEC-4E', 'Tecnología', '3', '2024/25'],
    ],
    problemColIndex: 3,
    brokenNF: '3FN',
    explanation:
      'nombre_asignatura y horas dependen de id_asignatura, no de la matrícula: transitividad PK → id_asignatura → nombre. Si la asignatura cambia de horas, hay que reescribir todas sus matrículas.',
    fixedTables: [
      { name: 'MATRICULAS', cols: ['id_matricula (PK)', 'id_alumno (FK)', 'id_asignatura (FK)', 'curso'] },
      { name: 'ASIGNATURAS', cols: ['id_asignatura (PK)', 'nombre', 'horas'] },
    ],
  },
  {
    id: 'l5n19',
    project: 'educacion',
    scenario:
      'Educación: el horario repite la planta del aula en cada franja.',
    tableName: 'HORARIOS',
    columns: ['id_horario', 'id_profesor', 'id_asignatura', 'id_aula', 'planta_aula', 'dia', 'hora'],
    rows: [
      ['H-01', 'PR-01', 'MAT-3E', '4B', '4', 'Lunes', '08:00'],
      ['H-02', 'PR-01', 'MAT-3E', '4B', '4', 'Martes', '09:00'],
      ['H-03', 'PR-02', 'LEN-3E', '4C', '4', 'Lunes', '08:00'],
      ['H-04', 'PR-03', 'TEC-4E', 'LAB-1', '1', 'Miércoles', '10:00'],
    ],
    problemColIndex: 4,
    brokenNF: '3FN',
    explanation:
      'planta_aula depende de id_aula, no del horario: transitividad PK → id_aula → planta. Si el aula 4B se traslada a la planta 2, habría que reescribir todo su horario histórico.',
    fixedTables: [
      { name: 'HORARIOS', cols: ['id_horario (PK)', 'id_profesor (FK)', 'id_asignatura (FK)', 'id_aula (FK)', 'dia', 'hora'] },
      { name: 'AULAS', cols: ['id_aula (PK)', 'codigo', 'planta', 'capacidad'] },
    ],
  },
  {
    id: 'l5n20',
    project: 'educacion',
    scenario:
      'Educación: la tabla de asignaciones repite el nombre y el departamento del profesor.',
    tableName: 'PROFESOR_ASIGNATURA',
    columns: ['id_profesor', 'id_asignatura', 'nombre_profesor', 'departamento', 'horas_semanales'],
    rows: [
      ['PR-01', 'MAT-3E', 'Lucía Pons', 'Ciencias', '8'],
      ['PR-01', 'TEC-4E', 'Lucía Pons', 'Ciencias', '4'],
      ['PR-02', 'LEN-3E', 'Mario Sanz', 'Humanidades', '6'],
      ['PR-03', 'MAT-4E', 'Sara Gil', 'Ciencias', '5'],
    ],
    problemColIndex: 2,
    brokenNF: '2FN',
    explanation:
      'La PK es compuesta (id_profesor, id_asignatura). nombre_profesor y departamento dependen solo del profesor, no de la asignatura: dependencia parcial = violación de 2FN.',
    fixedTables: [
      { name: 'PROFESOR_ASIGNATURA', cols: ['id_profesor (PK,FK)', 'id_asignatura (PK,FK)', 'horas_semanales'] },
      { name: 'PROFESORES', cols: ['id_profesor (PK)', 'nombre', 'departamento'] },
    ],
  },
];
