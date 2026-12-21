import type { PkChallenge } from '../types/dbquest';

/**
 * Nivel 2 — Elige la Clave Primaria (PK).
 * 20 retos repartidos entre RR. HH. (5), Salud (5), E-commerce & Streaming (5) y Educación (5).
 */
export const level2Challenges: PkChallenge[] = [
  {
    id: 'l2pk01',
    project: 'ecommerce',
    scenario: 'Clientes con nombres repetidos',
    tableName: 'CLIENTES',
    columns: ['id_cliente', 'nombre', 'apellidos', 'email', 'telefono'],
    rows: [
      ['1', 'Lucía', 'García', 'lucia.g@mail.com', '600111222'],
      ['2', 'Lucía', 'Martín', 'lucia.m@mail.com', '600333444'],
      ['3', 'Álvaro', 'García', 'alvaro.g@mail.com', '600555666'],
      ['4', 'Lucía', 'García', 'lucia.g2@mail.com', '600777888'],
    ],
    options: [
      {
        label: 'nombre',
        cols: ['nombre'],
        isCorrect: false,
        explanation:
          'Hay tres clientes llamados "Lucía". La PK debe ser única: si usas nombre, el segundo INSERT fallaría con violación de unicidad.',
      },
      {
        label: 'nombre + apellidos',
        cols: ['nombre', 'apellidos'],
        isCorrect: false,
        explanation:
          'Las filas 1 y 4 son ambas "Lucía García": la combinación sigue repitiéndose, así que no sirve como clave.',
      },
      {
        label: 'id_cliente',
        cols: ['id_cliente'],
        isCorrect: true,
        explanation:
          'El identificador numérico es único por definición, no nulo y no depende de datos que el cliente pueda cambiar. Es la PK perfecta.',
      },
      {
        label: 'email',
        cols: ['email'],
        isCorrect: false,
        explanation:
          'El email es buena candidata, pero un cliente puede cambiarlo (y en algunos sistemas es opcional), así que no es tan estable como un id interno.',
      },
    ],
  },
  {
    id: 'l2pk02',
    project: 'ecommerce',
    scenario: 'Usuarios con email cambiante',
    tableName: 'USUARIOS',
    columns: ['id_usuario', 'email', 'nombre', 'fecha_alta', 'ultimo_acceso'],
    rows: [
      ['10', 'ana@correo.es', 'Ana', '2024-01-05', '2025-11-02'],
      ['11', 'bru@correo.es', 'Bruno', '2024-02-11', '2025-11-01'],
      ['12', 'ana@empresa.com', 'Ana', '2024-03-20', '2025-10-28'],
      ['13', 'car@correo.es', 'Carla', '2024-04-02', '2025-11-03'],
    ],
    options: [
      {
        label: 'email',
        cols: ['email'],
        isCorrect: false,
        explanation:
          'Ana cambió de email (fila 12): si el email fuera PK, tendríamos que reescribir la clave y actualizar todas las FK que apuntaran a ella. Un desastre de integridad.',
      },
      {
        label: 'id_usuario',
        cols: ['id_usuario'],
        isCorrect: true,
        explanation:
          'El id numérico nunca cambia ni se reutiliza: las claves ajenas que apunten al usuario siguen siendo válidas aunque cambie el email.',
      },
      {
        label: 'fecha_alta',
        cols: ['fecha_alta'],
        isCorrect: false,
        explanation:
          'Dos usuarios dados de alta el mismo día romperían la unicidad, y las fechas no identifican de forma estable a nadie.',
      },
      {
        label: 'nombre',
        cols: ['nombre'],
        isCorrect: false,
        explanation:
          'Hay dos usuarios llamados "Ana": la PK fallaría por duplicidad además de ser un nombre que puede cambiar.',
      },
    ],
  },
  {
    id: 'l2pk03',
    project: 'ecommerce',
    scenario: 'Libros con ISBN vs título',
    tableName: 'LIBROS',
    columns: ['isbn', 'titulo', 'autor', 'editorial', 'anio', 'paginas'],
    rows: [
      ['978-84-376-0494-7', 'Cien años de soledad', 'G. García Márquez', 'Cátedra', '1967', '471'],
      ['978-84-204-1234-5', 'La casa de los espíritus', 'I. Allende', 'Debolsillo', '1982', '433'],
      ['978-84-376-0494-7', 'Cien años de soledad (ed. escolar)', 'G. García Márquez', 'Cátedra', '2010', '380'],
      ['978-84-9759-666-1', 'El principito', 'A. de Saint-Exupéry', 'Salamandra', '1943', '96'],
    ],
    options: [
      {
        label: 'titulo',
        cols: ['titulo'],
        isCorrect: false,
        explanation:
          'Puede haber varias ediciones o libros con el mismo título (e incluso aquí un título cambia con la edición). No garantiza unicidad ni estabilidad.',
      },
      {
        label: 'isbn',
        cols: ['isbn'],
        isCorrect: true,
        explanation:
          'El ISBN está normalizado para identificar de forma única una edición concreta de un libro: es la PK natural ideal de la tabla LIBROS.',
      },
      {
        label: 'autor + titulo',
        cols: ['autor', 'titulo'],
        isCorrect: false,
        explanation:
          'Las dos primeras filas son el mismo libro con distinta edición: si el título varía ligeramente, la combinación deja de ser fiable.',
      },
      {
        label: 'paginas',
        cols: ['paginas'],
        isCorrect: false,
        explanation:
          'El número de páginas no identifica nada: hay muchos libros con 96 páginas. Fallaría al instante por duplicados.',
      },
    ],
  },
  {
    id: 'l2pk04',
    project: 'rrhh',
    scenario: 'Candidatos con email duplicado en RR. HH.',
    tableName: 'CANDIDATOS',
    columns: ['id_candidato', 'email', 'nombre', 'puesto', 'fecha_postulacion', 'estado'],
    rows: [
      ['C-101', 'nuria@correo.es', 'Nuria', 'Desarrollador', '2025-09-12', 'Entrevista'],
      ['C-102', 'nuria@correo.es', 'Nuria G.', 'Desarrollador', '2025-10-01', 'Nueva'],
      ['C-103', 'erik@correo.es', 'Erik', 'Diseñador', '2025-09-30', 'Descartado'],
      ['C-104', 'ana@empresa.com', 'Ana', 'QA', '2025-10-05', 'Nueva'],
    ],
    options: [
      {
        label: 'email',
        cols: ['email'],
        isCorrect: false,
        explanation:
          'Nuria se postuló dos veces con el mismo email (filas 1 y 2): la PK fallaría por duplicidad justo cuando el sistema necesita registrar ambas candidaturas.',
      },
      {
        label: 'id_candidato',
        cols: ['id_candidato'],
        isCorrect: true,
        explanation:
          'El id interno del portal es único, obligatorio y estable: permite repetir emails y candidaturas sin romper la integridad.',
      },
      {
        label: 'puesto',
        cols: ['puesto'],
        isCorrect: false,
        explanation:
          'Hay dos candidatos al puesto de Desarrollador: se repite y además no identifica a la persona.',
      },
      {
        label: 'fecha_postulacion',
        cols: ['fecha_postulacion'],
        isCorrect: false,
        explanation:
          'Dos personas pueden postularse el mismo día: duplicados inmediatos y una fecha no identifica a nadie.',
      },
    ],
  },
  {
    id: 'l2pk05',
    project: 'ecommerce',
    scenario: 'Productos con código de barras',
    tableName: 'PRODUCTOS',
    columns: ['id_producto', 'codigo_barras', 'nombre', 'precio', 'stock', 'categoria'],
    rows: [
      ['100', '8412345678901', 'Yogur natural 1L', '1.25', '40', 'Lácteos'],
      ['101', '8412345678902', 'Galletas integrales', '2.10', '18', 'Snacks'],
      ['102', '8412345678901', 'Yogur natural 1L (pack 2)', '2.20', '12', 'Lácteos'],
      ['103', '8412345678904', 'Zumo de naranja 1L', '1.80', '25', 'Bebidas'],
    ],
    options: [
      {
        label: 'codigo_barras',
        cols: ['codigo_barras'],
        isCorrect: false,
        explanation:
          'Las filas 1 y 2 comparten código (8412345678901): un EAN mal escrito o un pack reutilizado rompe la unicidad. Además, algunos productos no llevan código.',
      },
      {
        label: 'id_producto',
        cols: ['id_producto'],
        isCorrect: true,
        explanation:
          'El id interno es único y controlado por la tienda: aguanta duplicados de EAN y productos sin código de barras.',
      },
      {
        label: 'nombre',
        cols: ['nombre'],
        isCorrect: false,
        explanation:
          'Dos productos pueden llamarse igual (distinto formato o envase): repetiría y además el nombre es editable.',
      },
      {
        label: 'precio',
        cols: ['precio'],
        isCorrect: false,
        explanation:
          'Muchos productos cuestan lo mismo: sería un caos de duplicados y el precio cambia cada día.',
      },
    ],
  },
  {
    id: 'l2pk06',
    project: 'ecommerce',
    scenario: 'Coches con matrícula',
    tableName: 'VEHICULOS',
    columns: ['matricula', 'marca', 'modelo', 'anio', 'color', 'id_dueno'],
    rows: [
      ['4521 LKM', 'Seat', 'León', '2019', 'Gris', '7'],
      ['9988 JKD', 'Toyota', 'Corolla', '2021', 'Blanco', '8'],
      ['1122 BCF', 'Ford', 'Focus', '2018', 'Negro', '7'],
      ['7733 TRD', 'Seat', 'León ST', '2022', 'Azul', '9'],
    ],
    options: [
      {
        label: 'matricula',
        cols: ['matricula'],
        isCorrect: true,
        explanation:
          'La matrícula está legalmente normalizada para ser única por vehículo: sirve como PK natural. Sí que exige cuidado con el traspaso, pero aquí es la mejor candidata.',
      },
      {
        label: 'marca + modelo',
        cols: ['marca', 'modelo'],
        isCorrect: false,
        explanation:
          'Hay miles de Seat León en circulación: la combinación es enormemente repetida. Fallaría en el primer INSERT.',
      },
      {
        label: 'id_dueno',
        cols: ['id_dueno'],
        isCorrect: false,
        explanation:
          'El dueño 7 tiene dos coches (filas 1 y 3): no es única y además un dueño puede no tener ningún coche.',
      },
      {
        label: 'anio',
        cols: ['anio'],
        isCorrect: false,
        explanation:
          'El año es solo descriptivo: cientos de vehículos se fabrican cada año. Duplicados masivos.',
      },
    ],
  },
  {
    id: 'l2pk07',
    project: 'rrhh',
    scenario: 'Nóminas mensuales de RR. HH.',
    tableName: 'NOMINAS',
    columns: ['id_nomina', 'id_empleado', 'periodo', 'bruto', 'neto', 'estado'],
    rows: [
      ['N-2025-11-001', 'E-01', '2025-11', '24000.00', '18720.00', 'Pagada'],
      ['N-2025-11-002', 'E-02', '2025-11', '31000.00', '23870.00', 'Pagada'],
      ['N-2025-11-003', 'E-01', '2025-11', '24000.00', '18720.00', 'Rectificada'],
      ['N-2025-12-001', 'E-01', '2025-12', '24000.00', '18720.00', 'Pendiente'],
    ],
    options: [
      {
        label: 'periodo',
        cols: ['periodo'],
        isCorrect: false,
        explanation:
          'En noviembre hay tres nóminas (filas 1-3): el periodo se repite con todos los empleados del mes. Fallaría al primer registro.',
      },
      {
        label: 'id_empleado + periodo',
        cols: ['id_empleado', 'periodo'],
        isCorrect: false,
        explanation:
          'Casi, pero el empleado E-01 tiene dos nóminas de 2025-11 (original y rectificada, filas 1 y 3): la combinación sigue repitiéndose.',
      },
      {
        label: 'id_nomina',
        cols: ['id_nomina'],
        isCorrect: true,
        explanation:
          'El número de nómina lo genera RR. HH. de forma única (incluye la rectificación): PK ideal y permite rectificar sin romper referencias.',
      },
      {
        label: 'neto',
        cols: ['neto'],
        isCorrect: false,
        explanation:
          'Los importes netos se repiten constantemente (filas 1 y 3 son iguales) y además cambian con cada ajuste: malísimo como clave.',
      },
    ],
  },
  {
    id: 'l2pk08',
    project: 'rrhh',
    scenario: 'Empleados con NSS',
    tableName: 'EMPLEADOS',
    columns: ['nss', 'id_empleado', 'nombre', 'departamento', 'salario', 'alta'],
    rows: [
      ['281234567890', 'E-01', 'Rosa', 'Ventas', '24000', '2020-03-01'],
      ['282345678901', 'E-02', 'Jorge', 'IT', '31000', '2019-07-15'],
      ['283456789012', 'E-03', 'Rosa', 'Compras', '26500', '2021-11-08'],
      ['284567890123', 'E-04', 'Marta', 'IT', '29800', '2022-01-10'],
    ],
    options: [
      {
        label: 'nombre',
        cols: ['nombre'],
        isCorrect: false,
        explanation:
          'Hay dos Rosas (filas 1 y 3): el nombre no es único ni estable. Se cambia por errores administrativos.',
      },
      {
        label: 'nss',
        cols: ['nss'],
        isCorrect: false,
        explanation:
          'El NSS es único, sí, pero es dato oficial externo: puede llegar vacío en altas recientes o corregirse por la Seguridad Social, lo que obligaría a reescribir la PK.',
      },
      {
        label: 'id_empleado',
        cols: ['id_empleado'],
        isCorrect: true,
        explanation:
          'El id interno de la empresa es único, obligatorio y estable: ideal para que el resto de tablas apunten a él con la FK.',
      },
      {
        label: 'departamento',
        cols: ['departamento'],
        isCorrect: false,
        explanation:
          'Varios empleados están en "IT" a la vez: duplicados inmediatos. Además describe un grupo, no a una persona.',
      },
    ],
  },
  {
    id: 'l2pk09',
    project: 'rrhh',
    scenario: 'Turnos por empleado y día en RR. HH.',
    tableName: 'TURNOS',
    columns: ['id_turno', 'id_empleado', 'fecha', 'turno', 'centro'],
    rows: [
      ['T-01', 'E-01', '2025-11-03', 'Mañana', 'Planta Norte'],
      ['T-02', 'E-01', '2025-11-03', 'Tarde', 'Planta Norte'],
      ['T-03', 'E-02', '2025-11-03', 'Mañana', 'Planta Sur'],
      ['T-04', 'E-03', '2025-11-04', 'Noche', 'Planta Sur'],
    ],
    options: [
      {
        label: 'fecha',
        cols: ['fecha'],
        isCorrect: false,
        explanation:
          'El 2025-11-03 aparece en tres filas: todos los turnos del día se repiten. Fallaría al insertar el segundo turno.',
      },
      {
        label: 'id_empleado + fecha',
        cols: ['id_empleado', 'fecha'],
        isCorrect: false,
        explanation:
          'Casi, pero E-01 tiene dos turnos el mismo día (mañana y tarde, filas 1 y 2): la pareja se repite. Un doble turno rompería la PK.',
      },
      {
        label: 'turno',
        cols: ['turno'],
        isCorrect: false,
        explanation:
          'Hay dos turnos de mañana en fechas distintas: se repite constantemente y no identifica a nadie.',
      },
      {
        label: 'id_turno',
        cols: ['id_turno'],
        isCorrect: true,
        explanation:
          'El identificador del turno lo genera el sistema para cada asignación, incluso si hay doble turno: únicamente y estable.',
      },
    ],
  },
  {
    id: 'l2pk10',
    project: 'rrhh',
    scenario: 'Solicitudes de ausencia con anulaciones',
    tableName: 'SOLICITUDES_AUSENCIA',
    columns: ['id_solicitud', 'id_empleado', 'tipo', 'fecha_inicio', 'fecha_fin', 'estado'],
    rows: [
      ['S-01', 'E-01', 'Vacaciones', '2025-12-22', '2025-12-31', 'Aprobada'],
      ['S-02', 'E-01', 'Vacaciones', '2025-12-22', '2025-12-31', 'Anulada'],
      ['S-03', 'E-02', 'Baja médica', '2025-11-10', '2025-11-14', 'Aprobada'],
      ['S-04', 'E-03', 'Permiso', '2025-12-22', '2025-12-23', 'Pendiente'],
    ],
    options: [
      {
        label: 'id_empleado',
        cols: ['id_empleado'],
        isCorrect: false,
        explanation:
          'E-01 tiene dos solicitudes (filas 1 y 2): un empleado pide permiso muchas veces al año. Duplicados asegurados.',
      },
      {
        label: 'id_empleado + fecha_inicio',
        cols: ['id_empleado', 'fecha_inicio'],
        isCorrect: false,
        explanation:
          'Las filas 1 y 2 chocan: la misma persona vuelve a pedir el mismo día tras anular la primera solicitud. La anulación es otra fila y necesita su propia clave.',
      },
      {
        label: 'fecha_inicio',
        cols: ['fecha_inicio'],
        isCorrect: false,
        explanation:
          'Dos empleados empiezan vacaciones el 2025-12-22: la fecha se repite y no identifica la solicitud.',
      },
      {
        label: 'id_solicitud',
        cols: ['id_solicitud'],
        isCorrect: true,
        explanation:
          'El número de solicitud es único para cada petición, también las anuladas y repetidas: la PK correcta.',
      },
    ],
  },
  {
    id: 'l2pk11',
    project: 'salud',
    scenario: 'Pacientes con contacto familiar compartido',
    tableName: 'PACIENTES',
    columns: ['id_paciente', 'num_historia', 'nombre', 'fecha_nac', 'telefono', 'email'],
    rows: [
      ['P-01', 'HC-1001', 'Lucía Ferrer', '1985-04-12', '600111222', 'lucia@mail.com'],
      ['P-02', 'HC-1002', 'Lucía Ferrer', '2016-09-02', '600111222', 'lucia@mail.com'],
      ['P-03', 'HC-1003', 'Mario Gil', '1972-01-30', '600333444', 'mario@mail.com'],
      ['P-04', 'HC-1004', 'Ana Soto', '1990-06-18', '600555666', 'ana@mail.com'],
    ],
    options: [
      {
        label: 'nombre',
        cols: ['nombre'],
        isCorrect: false,
        explanation:
          'Madre e hija se llaman igual (filas 1 y 2): el nombre se repite y además puede cambiar por error administrativo.',
      },
      {
        label: 'email',
        cols: ['email'],
        isCorrect: false,
        explanation:
          'Las filas 1 y 2 comparten email y teléfono porque son familia: en pediatría es lo más normal. Un contacto no identifica a una persona.',
      },
      {
        label: 'telefono',
        cols: ['telefono'],
        isCorrect: false,
        explanation:
          'Se repite en el mismo hogar y muchos pacientes ni siquiera tienen teléfono propio: no sirve como clave.',
      },
      {
        label: 'num_historia',
        cols: ['num_historia'],
        isCorrect: true,
        explanation:
          'El número de historia clínica se asigna a cada persona en el hospital y es único y estable: PK natural perfecta.',
      },
    ],
  },
  {
    id: 'l2pk12',
    project: 'salud',
    scenario: 'Cuadro médico, dos hermanos con el mismo apellido',
    tableName: 'MEDICOS',
    columns: ['id_medico', 'num_colegiado', 'nombre', 'especialidad', 'email'],
    rows: [
      ['M-01', '28-123456', 'Elena García', 'Cardiología', 'elena@hosp.com'],
      ['M-02', '28-654321', 'Javier García', 'Cardiología', 'javier@hosp.com'],
      ['M-03', '46-222333', 'Pablo Sanz', 'Traumatología', 'pablo@hosp.com'],
      ['M-04', '08-999888', 'Marta Vidal', 'Pediatría', 'marta@hosp.com'],
    ],
    options: [
      {
        label: 'nombre',
        cols: ['nombre'],
        isCorrect: false,
        explanation:
          'Dos compañeros apellidados García (filas 1 y 2) y muchos nombres repetidos en cualquier hospital: duplicados seguros.',
      },
      {
        label: 'especialidad',
        cols: ['especialidad'],
        isCorrect: false,
        explanation:
          'Elena y Javier son ambos cardiólogos: la especialidad se repite y agrupa a varios médicos, no identifica a uno.',
      },
      {
        label: 'num_colegiado',
        cols: ['num_colegiado'],
        isCorrect: true,
        explanation:
          'El número de colegiado lo asigna el colegio médico y es único para cada profesional: la clave natural del cuadro médico.',
      },
      {
        label: 'email',
        cols: ['email'],
        isCorrect: false,
        explanation:
          'Un email institucional puede cambiar de formato o repetirse en cuentas de servicio: es buena pista, pero no tan estable como el colegiado.',
      },
    ],
  },
  {
    id: 'l2pk13',
    project: 'salud',
    scenario: 'Agenda de citas con huecos anulados',
    tableName: 'CITAS',
    columns: ['id_cita', 'id_medico', 'id_paciente', 'fecha_hora', 'sala', 'estado'],
    rows: [
      ['C-1', 'M-01', 'P-01', '2025-11-10 09:00', 'Sala 2', 'Atendida'],
      ['C-2', 'M-01', 'P-02', '2025-11-10 09:00', 'Sala 2', 'Anulada'],
      ['C-3', 'M-01', 'P-03', '2025-11-10 10:00', 'Sala 2', 'Atendida'],
      ['C-4', 'M-02', 'P-01', '2025-11-11 09:00', 'Sala 5', 'Pendiente'],
    ],
    options: [
      {
        label: 'fecha_hora',
        cols: ['fecha_hora'],
        isCorrect: false,
        explanation:
          'La fila 1 y la 2 comparten las 09:00 del 10 de noviembre y también hay citas en paralelo en otras salas. Se repite.',
      },
      {
        label: 'id_medico + fecha_hora',
        cols: ['id_medico', 'fecha_hora'],
        isCorrect: false,
        explanation:
          'El hueco de las 09:00 con M-01 tiene dos filas: la cita anulada y la atendida. La combinación falla justo cuando el paciente anula y se reasigna.',
      },
      {
        label: 'id_cita',
        cols: ['id_cita'],
        isCorrect: true,
        explanation:
          'Cada cita tiene su número único, aunque el hueco se anule y se reutilice: PK estable para la agenda.',
      },
      {
        label: 'id_paciente',
        cols: ['id_paciente'],
        isCorrect: false,
        explanation:
          'P-01 aparece en dos citas (filas 1 y 4): un paciente viene muchas veces. No identifica una cita.',
      },
    ],
  },
  {
    id: 'l2pk14',
    project: 'salud',
    scenario: 'Líneas de receta con el mismo medicamento repetido',
    tableName: 'LINEA_RECETA',
    columns: ['id_receta', 'id_linea', 'id_medicamento', 'dosis', 'pauta', 'duracion'],
    rows: [
      ['R-10', '1', 'Ibuprofeno 600', '1 comprimido', 'cada 8 h', '5 días'],
      ['R-10', '2', 'Paracetamol 1 g', '1 comprimido', 'cada 6 h', '3 días'],
      ['R-10', '3', 'Ibuprofeno 600', 'media tableta', 'cada 12 h', '2 días'],
      ['R-11', '1', 'Amoxicilina 500', '1 cápsula', 'cada 8 h', '7 días'],
    ],
    options: [
      {
        label: 'id_receta',
        cols: ['id_receta'],
        isCorrect: false,
        explanation:
          'R-10 tiene tres líneas (filas 1-3): una receta lleva varios medicamentos. El id de receta se repite.',
      },
      {
        label: 'id_medicamento',
        cols: ['id_medicamento'],
        isCorrect: false,
        explanation:
          'El ibuprofeno aparece dos veces en la misma receta y miles de veces en todo el hospital: nunca es único.',
      },
      {
        label: 'id_receta + id_medicamento',
        cols: ['id_receta', 'id_medicamento'],
        isCorrect: false,
        explanation:
          'Las filas 1 y 3 son R-10 + Ibuprofeno 600: se repiten porque se receta el mismo fármaco con dos pautas distintas. La pareja falla.',
      },
      {
        label: 'id_receta + id_linea',
        cols: ['id_receta', 'id_linea'],
        isCorrect: true,
        explanation:
          'PK compuesta: cada línea se numera dentro de su receta. Permite repetir medicamento y agrupa las líneas por receta.',
      },
    ],
  },
  {
    id: 'l2pk15',
    project: 'salud',
    scenario: 'Resultados de analítica por prueba',
    tableName: 'RESULTADOS_ANALITICA',
    columns: ['id_resultado', 'id_analitica', 'id_prueba', 'valor', 'unidad'],
    rows: [
      ['RES-1', 'A-50', 'Glucosa', '92', 'mg/dL'],
      ['RES-2', 'A-50', 'Hemoglobina', '14,1', 'g/dL'],
      ['RES-3', 'A-50', 'Colesterol', '190', 'mg/dL'],
      ['RES-4', 'A-51', 'Glucosa', '105', 'mg/dL'],
    ],
    options: [
      {
        label: 'id_analitica',
        cols: ['id_analitica'],
        isCorrect: false,
        explanation:
          'La analítica A-50 tiene tres resultados (filas 1-3): una analítica incluye muchas pruebas. Se repite.',
      },
      {
        label: 'id_prueba',
        cols: ['id_prueba'],
        isCorrect: false,
        explanation:
          'La glucosa se mide en A-50 y en A-51 (filas 1 y 4): cada prueba se repite en miles de analíticas.',
      },
      {
        label: 'id_analitica + id_prueba',
        cols: ['id_analitica', 'id_prueba'],
        isCorrect: true,
        explanation:
          'Cada analítica mide cada prueba una sola vez: la pareja (analítica, prueba) es única y sirve como PK compuesta.',
      },
      {
        label: 'valor',
        cols: ['valor'],
        isCorrect: false,
        explanation:
          'Muchos resultados valen 92 o 105 y los valores cambian con cada paciente: no identifica nada.',
      },
    ],
  },
  {
    id: 'l2pk16',
    project: 'educacion',
    scenario: 'Alumnos con nombres y contactos familiares repetidos',
    tableName: 'ALUMNOS',
    columns: ['id_alumno', 'num_expediente', 'nombre', 'fecha_nac', 'email', 'curso'],
    rows: [
      ['A-01', 'EXP-2024-001', 'Lucía García', '2009-03-12', 'lucia.g@mail.com', '3º ESO A'],
      ['A-02', 'EXP-2024-002', 'Lucía García', '2010-07-25', 'familia.garcia@mail.com', '2º ESO B'],
      ['A-03', 'EXP-2023-045', 'Mario Gil', '2008-11-02', 'mario@mail.com', '4º ESO A'],
      ['A-04', 'EXP-2024-003', 'Ana Soto', '2009-05-19', 'ana.s@mail.com', '3º ESO A'],
    ],
    options: [
      {
        label: 'nombre',
        cols: ['nombre'],
        isCorrect: false,
        explanation:
          'Hay dos alumnas llamadas Lucía García (filas 1 y 2): el nombre se repite cada curso y además puede corregirse.',
      },
      {
        label: 'email',
        cols: ['email'],
        isCorrect: false,
        explanation:
          'Muchas familias comparten un único email y algunos alumnos no lo tienen: no identifica a la persona ni garantiza unicidad.',
      },
      {
        label: 'curso',
        cols: ['curso'],
        isCorrect: false,
        explanation:
          'En cada curso hay decenas de alumnos: el valor se repite en todas las filas del mismo grupo.',
      },
      {
        label: 'num_expediente',
        cols: ['num_expediente'],
        isCorrect: true,
        explanation:
          'El número de expediente lo asigna el centro a cada alumno y es único y estable durante toda su escolarización: la PK natural.',
      },
    ],
  },
  {
    id: 'l2pk17',
    project: 'educacion',
    scenario: 'Asignaturas con el mismo nombre en cursos distintos',
    tableName: 'ASIGNATURAS',
    columns: ['id_asignatura', 'codigo', 'nombre', 'horas', 'departamento'],
    rows: [
      ['AS-01', 'MAT-3E', 'Matemáticas', '4', 'Ciencias'],
      ['AS-02', 'MAT-4E', 'Matemáticas', '4', 'Ciencias'],
      ['AS-03', 'LEN-3E', 'Lengua', '4', 'Humanidades'],
      ['AS-04', 'TEC-4E', 'Tecnología', '3', 'Ciencias'],
    ],
    options: [
      {
        label: 'nombre',
        cols: ['nombre'],
        isCorrect: false,
        explanation:
          'Matemáticas de 3º y de 4º se llaman igual (filas 1 y 2): el nombre se repite aunque el currículo sea distinto.',
      },
      {
        label: 'horas',
        cols: ['horas'],
        isCorrect: false,
        explanation:
          'Muchas asignaturas comparten 4 horas semanales: sería un caos de duplicados.',
      },
      {
        label: 'departamento',
        cols: ['departamento'],
        isCorrect: false,
        explanation:
          'El departamento agrupa varias asignaturas: se repite constantemente y no identifica un currículo concreto.',
      },
      {
        label: 'codigo',
        cols: ['codigo'],
        isCorrect: true,
        explanation:
          'El código (MAT-3E, MAT-4E...) identifica cada asignatura y curso de forma única y estable: la PK correcta.',
      },
    ],
  },
  {
    id: 'l2pk18',
    project: 'educacion',
    scenario: 'Matrículas repetidas al cambiar de curso',
    tableName: 'MATRICULAS',
    columns: ['id_matricula', 'id_alumno', 'id_asignatura', 'curso', 'estado'],
    rows: [
      ['M-01', 'A-01', 'MAT-3E', '2024/25', 'Activa'],
      ['M-02', 'A-01', 'MAT-3E', '2025/26', 'Activa'],
      ['M-03', 'A-02', 'MAT-3E', '2024/25', 'Activa'],
      ['M-04', 'A-03', 'TEC-4E', '2024/25', 'Activa'],
    ],
    options: [
      {
        label: 'id_alumno',
        cols: ['id_alumno'],
        isCorrect: false,
        explanation:
          'A-01 aparece dos veces (filas 1 y 2): cada alumno cursa muchas asignaturas. Duplicados inmediatos.',
      },
      {
        label: 'id_asignatura',
        cols: ['id_asignatura'],
        isCorrect: false,
        explanation:
          'MAT-3E está matriculada por decenas de alumnos: la asignatura se repite en todas sus matrículas.',
      },
      {
        label: 'id_alumno + id_asignatura',
        cols: ['id_alumno', 'id_asignatura'],
        isCorrect: false,
        explanation:
          'Las filas 1 y 2 son A-01 + MAT-3E: el alumno repite la asignatura en otro curso académico y la pareja se repite.',
      },
      {
        label: 'id_matricula',
        cols: ['id_matricula'],
        isCorrect: true,
        explanation:
          'Cada matrícula es un contrato único por alumno, asignatura y curso: el id permite repetir asignatura sin romper la PK.',
      },
    ],
  },
  {
    id: 'l2pk19',
    project: 'educacion',
    scenario: 'Actas de evaluación por convocatoria',
    tableName: 'ACTAS',
    columns: ['id_asignatura', 'evaluacion', 'convocatoria', 'fecha', 'profesor'],
    rows: [
      ['MAT-3E', '1ª', 'Ordinaria', '2024-12-10', 'Lucía Pons'],
      ['MAT-3E', '1ª', 'Extraordinaria', '2025-01-15', 'Lucía Pons'],
      ['MAT-3E', '2ª', 'Ordinaria', '2025-03-20', 'Lucía Pons'],
      ['LEN-3E', '1ª', 'Ordinaria', '2024-12-10', 'Mario Sanz'],
    ],
    options: [
      {
        label: 'id_asignatura',
        cols: ['id_asignatura'],
        isCorrect: false,
        explanation:
          'MAT-3E aparece en tres actas (filas 1-3): cada asignatura tiene varias evaluaciones y convocatorias.',
      },
      {
        label: 'fecha',
        cols: ['fecha'],
        isCorrect: false,
        explanation:
          'Dos actas se firman el mismo día (filas 1 y 4): la fecha no identifica el acta.',
      },
      {
        label: 'id_asignatura + evaluacion',
        cols: ['id_asignatura', 'evaluacion'],
        isCorrect: false,
        explanation:
          'Las filas 1 y 2 son MAT-3E + 1ª: en la misma evaluación hay convocatoria ordinaria y extraordinaria. La pareja se repite.',
      },
      {
        label: 'id_asignatura + evaluacion + convocatoria',
        cols: ['id_asignatura', 'evaluacion', 'convocatoria'],
        isCorrect: true,
        explanation:
          'PK compuesta de tres columnas: cada asignatura tiene una sola acta por evaluación y convocatoria. Es el patrón real de cualquier secretaría.',
      },
    ],
  },
  {
    id: 'l2pk20',
    project: 'educacion',
    scenario: 'Aulas del centro con capacidades repetidas',
    tableName: 'AULAS',
    columns: ['id_aula', 'codigo', 'planta', 'capacidad', 'tipo'],
    rows: [
      ['AU-01', '4B', '4', '30', 'Aula normal'],
      ['AU-02', '4C', '4', '30', 'Aula normal'],
      ['AU-03', 'LAB-1', '1', '24', 'Laboratorio'],
      ['AU-04', 'GIM', '0', '60', 'Gimnasio'],
    ],
    options: [
      {
        label: 'capacidad',
        cols: ['capacidad'],
        isCorrect: false,
        explanation:
          'Las aulas 4B y 4C tienen 30 puestos (filas 1 y 2): la capacidad se repite en todo el centro.',
      },
      {
        label: 'planta',
        cols: ['planta'],
        isCorrect: false,
        explanation:
          'En cada planta hay varias aulas: el valor se repite y no identifica ningún espacio.',
      },
      {
        label: 'tipo',
        cols: ['tipo'],
        isCorrect: false,
        explanation:
          'Hay muchas aulas normales en el centro: el tipo agrupa, no identifica.',
      },
      {
        label: 'codigo',
        cols: ['codigo'],
        isCorrect: true,
        explanation:
          'El código de aula (4B, LAB-1...) es único y estable en el centro: la PK natural para reservas y horarios.',
      },
    ],
  },
];
