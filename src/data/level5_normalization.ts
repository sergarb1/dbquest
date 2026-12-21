import type { NormalizationChallenge } from '../types/dbquest';

/**
 * Nivel 5 — Caza el desastre: 1FN, 2FN y 3FN.
 * 8 retos con tablas rotas y su división corregida.
 */
export const level5Challenges: NormalizationChallenge[] = [
  {
    id: 'l5n01',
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
    scenario:
      'RR. HH.: la plantilla guarda juntos el curso y la nota media de cada empleado en la tabla de contratos.',
    tableName: 'CONTRATOS',
    columns: ['id_contrato', 'id_empleado', 'curso_formacion', 'nota_curso', 'fecha_alta', 'salario'],
    rows: [
      ['CT-1', 'E-01', 'Prevención', '8.5', '2023-03-01', '24000'],
      ['CT-1', 'E-01', 'Excel avanzado', '7.0', '2023-03-01', '24000'],
      ['CT-2', 'E-02', 'SQL básico', '9.0', '2024-01-15', '31000'],
      ['CT-2', 'E-02', 'Prevención', '8.0', '2024-01-15', '31000'],
    ],
    problemColIndex: 3,
    brokenNF: '2FN',
    explanation:
      'PK compuesta (id_contrato, curso_formacion): nota_curso depende solo del curso, no de la pareja completa. Además fecha_alta y salario se repiten por cada curso (dependencia parcial clásica).',
    fixedTables: [
      { name: 'CONTRATOS', cols: ['id_contrato (PK)', 'id_empleado (FK)', 'fecha_alta', 'salario'] },
      { name: 'CURSOS_REALIZADOS', cols: ['id_contrato (PK,FK)', 'curso_formacion (PK)', 'nota_curso'] },
    ],
  },
  {
    id: 'l5n05',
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
    scenario:
      'RR. HH.: la tabla PUESTOS repite el responsable y la ubicación del departamento en cada vacante.',
    tableName: 'PUESTOS',
    columns: ['id_puesto', 'titulo', 'id_departamento', 'nombre_departamento', 'responsable_departamento', 'salario_min'],
    rows: [
      ['P-01', 'Desarrollador', 'D-02', 'IT', 'Jorge Ruiz', '30000'],
      ['P-02', 'Diseñador UX', 'D-02', 'IT', 'Jorge Ruiz', '28000'],
      ['P-03', 'Comercial', 'D-01', 'Ventas', 'Rosa Cano', '22000'],
      ['P-04', 'Técnico soporte', 'D-02', 'IT', 'Jorge Ruiz', '25000'],
    ],
    problemColIndex: 4,
    brokenNF: '3FN',
    explanation:
      'El responsable del departamento depende de id_departamento, no del puesto: transitividad PK → departamento → responsable. Si Jorge deja IT habría que actualizar todas las vacantes de IT.',
    fixedTables: [
      { name: 'PUESTOS', cols: ['id_puesto (PK)', 'titulo', 'id_departamento (FK)', 'salario_min'] },
      { name: 'DEPARTAMENTOS', cols: ['id_departamento (PK)', 'nombre', 'responsable'] },
    ],
  },
  {
    id: 'l5n07',
    scenario:
      'RR. HH.: en la tabla EMPLEADOS, el código postal y la ciudad viven junto a la dirección.',
    tableName: 'EMPLEADOS',
    columns: ['id_empleado', 'nombre', 'calle', 'cp', 'ciudad', 'provincia'],
    rows: [
      ['E-01', 'Marta López', 'Mayor 12', '28013', 'Madrid', 'Madrid'],
      ['E-02', 'Jorge Ruiz', 'Sol 4', '28013', 'Madrid', 'Madrid'],
      ['E-03', 'Rosa Cano', 'Castillo 8', '46003', 'Valencia', 'Valencia'],
      ['E-04', 'Iván Serra', 'Playa 21', '08018', 'Barcelona', 'Barcelona'],
    ],
    problemColIndex: 5,
    brokenNF: '3FN',
    explanation:
      'provincia depende de la ciudad y el cp, no del id_empleado: transitividad. Guardar provincia en cada empleado duplica el dato en todas las filas de Madrid y obliga a correcciones masivas.',
    fixedTables: [
      { name: 'EMPLEADOS', cols: ['id_empleado (PK)', 'nombre', 'calle', 'cp', 'id_ciudad (FK)'] },
      { name: 'CIUDADES', cols: ['id_ciudad (PK)', 'nombre', 'cp', 'provincia'] },
    ],
  },
  {
    id: 'l5n08',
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
];
