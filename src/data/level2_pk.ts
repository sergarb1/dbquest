import type { PkChallenge } from '../types/dbquest';

/**
 * Nivel 2 — Elige la Clave Primaria (PK).
 * 8 retos con tablas y datos reales.
 */
export const level2Challenges: PkChallenge[] = [
  {
    id: 'l2pk01',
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
];
