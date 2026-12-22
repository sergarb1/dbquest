import type { FullCase } from '../types/dbquest';

/**
 * Nivel 7 — Casos completos de principio a fin + DDL.
 * Dos casos por proyecto (8 en total): clínica y hospital (Salud), streaming y
 * tienda de repuestos (E-commerce), personal y transporte (RR. HH.) y
 * centro educativo y biblioteca (Educación).
 */
export const level7Cases: FullCase[] = [
  {
    id: 'l7case01',
    project: 'salud',
    title: 'Clínica Veterinaria Huellas',
    description:
      'Diseña desde cero la BD de una clínica que gestiona clientes, mascotas, veterinarios y consultas.',
    steps: [
      {
        kind: 'intro',
        text: 'Huellas abre su clínica y quiere dejar el Excel. Empezamos por lo básico: ¿qué guardamos?',
        explanation:
          'Un buen diseño empieza listando entidades y atributos antes de tocar un CREATE TABLE.',
      },
      {
        kind: 'entidad',
        text: 'Lee la frase y clasifica cada parte: ¿entidad, atributo o ruido?',
        tokens: [
          { text: 'El cliente Pablo', role: 'entidad' },
          { text: 'trae a su gato Tom', role: 'entidad' },
          { text: 'con peso de 4,2 kg', role: 'atributo' },
          { text: 'el sábado pasado', role: 'atributo' },
          { text: 'y pagó en efectivo', role: 'ruido' },
        ],
        explanation:
          'Cliente, Mascota y (la consulta) son entidades; el peso y la fecha son atributos; "pagó en efectivo" es ruido de proceso, no un dato del modelo.',
      },
      {
        kind: 'cardinalidad',
        text: 'Ahora las relaciones: responde las dos preguntas.',
        cardinality: {
          entityA: 'Cliente',
          entityB: 'Mascota',
          relationVerb: 'tiene',
          qAToB: '¿Un Cliente puede tener varias Mascotas?',
          ansAToB: true,
          qBToA: '¿Una Mascota puede tener varios Clientes?',
          ansBToA: false,
          result: '1:N',
        },
        explanation:
          'Cliente 1:N Mascota: la FK id_cliente vive en MASCOTA.',
      },
      {
        kind: 'cardinalidad',
        text: 'Y la relación entre veterinarios y consultas.',
        cardinality: {
          entityA: 'Veterinario',
          entityB: 'Consulta',
          relationVerb: 'atiende',
          qAToB: '¿Un Veterinario puede atender muchas Consultas?',
          ansAToB: true,
          qBToA: '¿Una Consulta puede ser atendida por varios Veterinarios?',
          ansBToA: false,
          result: '1:N',
        },
        explanation:
          'Cada consulta la firma un único veterinario: FK id_veterinario en CONSULTA.',
      },
      {
        kind: 'fk',
        text: 'Última pieza: ¿dónde va la clave ajena de la mascota?',
        fk: {
          question: '¿En qué tabla va id_mascota?',
          options: [
            {
              label: 'En la tabla CONSULTA',
              isCorrect: true,
              explanation:
                'La consulta es el lado N: ahí vive id_mascota (y también id_veterinario).',
            },
            {
              label: 'En la tabla MASCOTA',
              isCorrect: false,
              explanation:
                'MASCOTA ya tiene su PK; apuntar a sí misma no registra qué visita se le hizo.',
            },
            {
              label: 'En una tabla puente',
              isCorrect: false,
              explanation:
                'No hay N:M: cada consulta es de una sola mascota. No hace falta puente.',
            },
          ],
        },
        explanation:
          'CONSULTA concentra las FK: id_mascota e id_veterinario. Modelo listo para el DDL.',
      },
      {
        kind: 'resumen',
        text: '¡Esquema completo! Aquí está el DDL real de Huellas:',
        explanation:
          'Cuatro tablas, PK, FK y NOT NULL: el esqueleto de cualquier clínica bien modelada.',
      },
    ],
    ddl: `CREATE TABLE clientes (
  id_cliente INT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  telefono VARCHAR(20) NOT NULL,
  email VARCHAR(120)
);

CREATE TABLE mascotas (
  id_mascota INT PRIMARY KEY,
  id_cliente INT NOT NULL,
  nombre VARCHAR(80) NOT NULL,
  especie VARCHAR(40) NOT NULL,
  raza VARCHAR(60),
  peso DECIMAL(5,2),
  fecha_nacimiento DATE,
  CONSTRAINT fk_mascota_cliente FOREIGN KEY (id_cliente)
    REFERENCES clientes(id_cliente)
);

CREATE TABLE veterinarios (
  id_veterinario INT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  colegiado VARCHAR(30) NOT NULL UNIQUE,
  especialidad VARCHAR(60)
);

CREATE TABLE consultas (
  id_consulta INT PRIMARY KEY,
  id_mascota INT NOT NULL,
  id_veterinario INT NOT NULL,
  fecha DATE NOT NULL,
  motivo VARCHAR(200) NOT NULL,
  diagnostico VARCHAR(300),
  importe DECIMAL(8,2),
  CONSTRAINT fk_consulta_mascota FOREIGN KEY (id_mascota)
    REFERENCES mascotas(id_mascota),
  CONSTRAINT fk_consulta_vet FOREIGN KEY (id_veterinario)
    REFERENCES veterinarios(id_veterinario)
);`,
  },
  {
    id: 'l7case02',
    project: 'ecommerce',
    title: 'Plataforma de Streaming',
    description:
      'Diseña la BD de un servicio de vídeo: usuarios, perfiles, series/películas, géneros y reproducciones.',
    steps: [
      {
        kind: 'intro',
        text: 'Llega "Streamia": suscripciones con perfiles familiares y catálogo con géneros. Vamos por partes.',
        explanation:
          'El truco de este caso: perfiles 1:1-con-usuario y catálogo N:M-con-géneros.',
      },
      {
        kind: 'entidad',
        text: 'Clasifica las partes de esta frase de la ficha de una serie.',
        tokens: [
          { text: 'La serie Nebulosa', role: 'entidad' },
          { text: 'tiene 3 temporadas', role: 'atributo' },
          { text: 'y pertenece a Ciencia Ficción', role: 'entidad' },
          { text: 'disponible desde el 12 de marzo', role: 'atributo' },
          { text: 'que la recomendó la portada', role: 'ruido' },
        ],
        explanation:
          'Serie y Género son entidades; temporadas y fecha de estreno son atributos; "que la recomendó la portada" es ruido de interfaz.',
      },
      {
        kind: 'cardinalidad',
        text: 'Un usuario con la suscripción familiar: ¿cuántos perfiles?',
        cardinality: {
          entityA: 'Usuario',
          entityB: 'Perfil',
          relationVerb: 'posee',
          qAToB: '¿Un Usuario puede tener varios Perfiles?',
          ansAToB: true,
          qBToA: '¿Un Perfil puede ser de varios Usuarios?',
          ansBToA: false,
          result: '1:N',
        },
        explanation:
          'La suscripción familiar admite hasta N perfiles (Niños, Adultos...), pero cada perfil cuelga de un único usuario: FK id_usuario en PERFIL.',
      },
      {
        kind: 'cardinalidad',
        text: 'El catálogo y sus géneros.',
        cardinality: {
          entityA: 'Titulo',
          entityB: 'Genero',
          relationVerb: 'clasifica en',
          qAToB: '¿Un Título puede tener varios Géneros?',
          ansAToB: true,
          qBToA: '¿Un Género puede tener varios Títulos?',
          ansBToA: true,
          result: 'N:M',
        },
        explanation:
          'Nebulosa es "Ciencia Ficción + Suspense" y el género Ciencia Ficción tiene cientos de títulos: N:M con tabla puente.',
      },
      {
        kind: 'fk',
        text: 'Las reproducciones (qué vio y cuándo): ¿cómo quedan las claves?',
        fk: {
          question: '¿Cómo modelamos REPRODUCCIONES?',
          options: [
            {
              label: 'Tabla REPRODUCCIONES(id_perfil, id_titulo, fecha, minutos_vistos)',
              isCorrect: true,
              explanation:
                'Tabla de hechos con las dos FK: cada fila es una visualización con su fecha y avance.',
            },
            {
              label: 'Columna vistos en PERFIL con los títulos separados por comas',
              isCorrect: false,
              explanation:
                'Eso rompe 1FN: no podrías calcular el "top del perfil" ni borrar una vista concreta.',
            },
            {
              label: 'id_perfil dentro de TITULOS',
              isCorrect: false,
              explanation:
                'Un título lo ven miles de perfiles: una sola columna no cabe en el dato.',
            },
          ],
        },
        explanation:
          'REPRODUCCIONES es la tabla puente N:M con atributos propios (fecha, minutos): el histórico de visualizaciones.',
      },
      {
        kind: 'resumen',
        text: 'Streamia modelada. Aquí tienes el DDL:',
        explanation:
          'Usuarios, perfiles, títulos, géneros, puente de géneros y reproducciones: el esqueleto de Netflix en miniatura.',
      },
    ],
    ddl: `CREATE TABLE usuarios (
  id_usuario INT PRIMARY KEY,
  email VARCHAR(150) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  fecha_alta DATE NOT NULL,
  plan VARCHAR(20) NOT NULL
);

CREATE TABLE perfiles (
  id_perfil INT PRIMARY KEY,
  id_usuario INT NOT NULL,
  nombre VARCHAR(50) NOT NULL,
  infantil BOOLEAN NOT NULL DEFAULT FALSE,
  CONSTRAINT fk_perfil_usuario FOREIGN KEY (id_usuario)
    REFERENCES usuarios(id_usuario)
);

CREATE TABLE titulos (
  id_titulo INT PRIMARY KEY,
  titulo VARCHAR(150) NOT NULL,
  tipo VARCHAR(10) NOT NULL CHECK (tipo IN ('SERIE', 'PELICULA')),
  anio INT NOT NULL,
  duracion_min INT,
  temporadas INT
);

CREATE TABLE generos (
  id_genero INT PRIMARY KEY,
  nombre VARCHAR(60) NOT NULL UNIQUE
);

CREATE TABLE titulo_genero (
  id_titulo INT NOT NULL,
  id_genero INT NOT NULL,
  PRIMARY KEY (id_titulo, id_genero),
  CONSTRAINT fk_tg_titulo FOREIGN KEY (id_titulo)
    REFERENCES titulos(id_titulo),
  CONSTRAINT fk_tg_genero FOREIGN KEY (id_genero)
    REFERENCES generos(id_genero)
);

CREATE TABLE reproducciones (
  id_reproduccion INT PRIMARY KEY,
  id_perfil INT NOT NULL,
  id_titulo INT NOT NULL,
  fecha DATETIME NOT NULL,
  minutos_vistos INT NOT NULL,
  CONSTRAINT fk_repro_perfil FOREIGN KEY (id_perfil)
    REFERENCES perfiles(id_perfil),
  CONSTRAINT fk_repro_titulo FOREIGN KEY (id_titulo)
    REFERENCES titulos(id_titulo)
);`,
  },
  {
    id: 'l7case03',
    project: 'rrhh',
    title: 'Gestión de Personal (RR. HH.)',
    description:
      'El caso de RR. HH.: departamentos, empleados, contratos, ausencias y formación obligatoria con su DDL.',
    steps: [
      {
        kind: 'intro',
        text: 'La empresa "Talleres Horizonte" quiere llevar personal, nóminas y formación en una sola BD. Este es tu caso de RR. HH.',
        explanation:
          'Diseñar RR. HH. es el banco de pruebas clásico: 1:N de departamento, ausencias acumulables y formación N:M.',
      },
      {
        kind: 'entidad',
        text: 'Clasifica esta ficha de alta de personal.',
        tokens: [
          { text: 'La empleada Carla', role: 'entidad' },
          { text: 'ingresa en el departamento Compras', role: 'entidad' },
          { text: 'con un salario de 26.000 €', role: 'atributo' },
          { text: 'el 1 de septiembre', role: 'atributo' },
          { text: 'y le caen bien sus compañeros', role: 'ruido' },
        ],
        explanation:
          'Empleado y Departamento son entidades; salario y fecha de alta son atributos; "le caen bien sus compañeros" es ruido que no vive en ninguna columna.',
      },
      {
        kind: 'cardinalidad',
        text: 'Departamento y plantilla.',
        cardinality: {
          entityA: 'Departamento',
          entityB: 'Empleado',
          relationVerb: 'agrupa a',
          qAToB: '¿Un Departamento puede tener varios Empleados?',
          ansAToB: true,
          qBToA: '¿Un Empleado puede estar en varios Departamentos a la vez?',
          ansBToA: false,
          result: '1:N',
        },
        explanation:
          '1:N clásico de RR. HH.: FK id_departamento en EMPLEADO.',
      },
      {
        kind: 'cardinalidad',
        text: 'Formación obligatoria: cursos y plantilla.',
        cardinality: {
          entityA: 'Empleado',
          entityB: 'Curso',
          relationVerb: 'realiza',
          qAToB: '¿Un Empleado puede hacer varios Cursos?',
          ansAToB: true,
          qBToA: '¿Un Curso puede ser hecho por varios Empleados?',
          ansBToA: true,
          result: 'N:M',
        },
        explanation:
          'N:M: cada empleado hace muchos cursos y cada curso lo cursa toda la plantilla. La tabla puente guarda fecha_fin y nota.',
      },
      {
        kind: 'fk',
        text: 'Las ausencias del personal: ¿dónde vive la clave?',
        fk: {
          question: '¿En qué tabla va id_empleado para las ausencias?',
          options: [
            {
              label: 'En la tabla AUSENCIA',
              isCorrect: true,
              explanation:
                'Cada ausencia (vacación, baja, permiso) pertenece a un empleado: FK en el lado N.',
            },
            {
              label: 'En la tabla EMPLEADO',
              isCorrect: false,
              explanation:
                'Ahí solo cabría una ausencia por persona: al pedir el segundo mes de vacaciones, adiós histórico.',
            },
            {
              label: 'En una tabla puente AUSENCIA_EMPLEADO',
              isCorrect: false,
              explanation:
                'Una ausencia no se comparte entre personas: no hay N:M que romper.',
            },
          ],
        },
        explanation:
          'AUSENCIA lleva id_empleado como FK; con id_ausencia como PK identificas cada evento.',
      },
      {
        kind: 'resumen',
        text: 'Personal modelado de punta a punta. Este es el DDL:',
        explanation:
          'Departamentos, empleados, contratos, ausencias y formación: cubre altas, bajas, nóminas y cursos sin redundancia.',
      },
    ],
    ddl: `CREATE TABLE departamentos (
  id_departamento INT PRIMARY KEY,
  nombre VARCHAR(80) NOT NULL UNIQUE,
  presupuesto DECIMAL(12,2) NOT NULL,
  responsable VARCHAR(100)
);

CREATE TABLE empleados (
  id_empleado INT PRIMARY KEY,
  id_departamento INT NOT NULL,
  nss VARCHAR(12) NOT NULL UNIQUE,
  nombre VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  fecha_alta DATE NOT NULL,
  salario_base DECIMAL(10,2) NOT NULL,
  CONSTRAINT fk_emp_depto FOREIGN KEY (id_departamento)
    REFERENCES departamentos(id_departamento)
);

CREATE TABLE contratos (
  id_contrato INT PRIMARY KEY,
  id_empleado INT NOT NULL,
  tipo VARCHAR(30) NOT NULL,
  inicio DATE NOT NULL,
  fin DATE,
  jornada_semanal DECIMAL(4,2) NOT NULL,
  CONSTRAINT fk_contrato_emp FOREIGN KEY (id_empleado)
    REFERENCES empleados(id_empleado)
);

CREATE TABLE ausencias (
  id_ausencia INT PRIMARY KEY,
  id_empleado INT NOT NULL,
  tipo VARCHAR(30) NOT NULL,
  fecha_inicio DATE NOT NULL,
  fecha_fin DATE NOT NULL,
  dias DECIMAL(5,1) NOT NULL,
  CONSTRAINT fk_ausencia_emp FOREIGN KEY (id_empleado)
    REFERENCES empleados(id_empleado)
);

CREATE TABLE cursos (
  id_curso INT PRIMARY KEY,
  nombre VARCHAR(120) NOT NULL,
  horas INT NOT NULL,
  certificado BOOLEAN NOT NULL DEFAULT FALSE
);

CREATE TABLE formaciones (
  id_empleado INT NOT NULL,
  id_curso INT NOT NULL,
  fecha_fin DATE,
  nota DECIMAL(4,2),
  PRIMARY KEY (id_empleado, id_curso),
  CONSTRAINT fk_form_emp FOREIGN KEY (id_empleado)
    REFERENCES empleados(id_empleado),
  CONSTRAINT fk_form_curso FOREIGN KEY (id_curso)
    REFERENCES cursos(id_curso)
);`,
  },
  {
    id: 'l7case04',
    project: 'educacion',
    title: 'Instituto Educa',
    description:
      'Diseña la BD de un instituto: cursos, alumnos, asignaturas, profesorado, matrículas y notas.',
    steps: [
      {
        kind: 'intro',
        text: 'El Instituto Educa quiere dejar las hojas de cálculo y llevar matrículas, horarios y notas en una sola BD. Empezamos por lo básico.',
        explanation:
          'Un centro educativo combina un 1:N clásico (curso → alumno) y un N:M con atributos (matrículas y notas).',
      },
      {
        kind: 'entidad',
        text: 'Clasifica las partes de esta frase de la secretaría.',
        tokens: [
          { text: 'La alumna Lucía', role: 'entidad' },
          { text: 'se matricula', role: 'ruido' },
          { text: 'en Matemáticas', role: 'entidad' },
          { text: 'el curso 2024/25', role: 'atributo' },
          { text: 'con nota media 7,5', role: 'atributo' },
        ],
        explanation:
          'Alumna y Asignatura son entidades; el curso académico y la nota son atributos de la matrícula; "se matricula" es el proceso que genera la fila.',
      },
      {
        kind: 'cardinalidad',
        text: 'Alumnado y asignaturas: la relación más importante del centro.',
        cardinality: {
          entityA: 'Alumno',
          entityB: 'Asignatura',
          relationVerb: 'se matricula en',
          qAToB: '¿Un Alumno puede matricularse en varias Asignaturas?',
          ansAToB: true,
          qBToA: '¿Una Asignatura puede tener varios Alumnos matriculados?',
          ansBToA: true,
          result: 'N:M',
        },
        explanation:
          'Un alumno cursa muchas asignaturas y cada asignatura tiene decenas de alumnos: N:M. La tabla MATRICULA guardará curso académico y estado.',
      },
      {
        kind: 'cardinalidad',
        text: 'Y el profesorado con las asignaturas.',
        cardinality: {
          entityA: 'Profesor',
          entityB: 'Asignatura',
          relationVerb: 'imparte',
          qAToB: '¿Un Profesor puede impartir varias Asignaturas?',
          ansAToB: true,
          qBToA: '¿Una Asignatura puede ser impartida por varios Profesores?',
          ansBToA: true,
          result: 'N:M',
        },
        explanation:
          'Con desdobles y sustituciones, una asignatura tiene varios profesores: N:M con tabla puente PROFESOR_ASIGNATURA.',
      },
      {
        kind: 'fk',
        text: 'Última pieza: ¿dónde va la clave ajena de la matrícula?',
        fk: {
          question: '¿En qué tabla va id_alumno?',
          options: [
            {
              label: 'En la tabla MATRICULA',
              isCorrect: true,
              explanation:
                'La matrícula es el lado N: ahí vive id_alumno junto a id_asignatura y el curso académico.',
            },
            {
              label: 'En la tabla ALUMNO',
              isCorrect: false,
              explanation:
                'Con id_matricula en ALUMNO, cada alumno tendría una única asignatura. La ficha del alumno no puede almacenar una lista de matrículas.',
            },
            {
              label: 'En una tabla puente ALUMNO_MATRICULA',
              isCorrect: false,
              explanation:
                'MATRICULA ya es la tabla que une alumno y asignatura. Otro puente encima solo duplicaría filas.',
            },
          ],
        },
        explanation:
          'MATRICULA concentra las dos FK y el curso académico. Las notas cuelgan después de cada matrícula.',
      },
      {
        kind: 'resumen',
        text: '¡Esquema completo! Aquí está el DDL real del Instituto Educa:',
        explanation:
          'Cursos, alumnos, asignaturas, profesores, matrículas y notas: cubre secretaría, actas y boletines sin redundancia.',
      },
    ],
    ddl: `CREATE TABLE cursos (
  id_curso INT PRIMARY KEY,
  nombre VARCHAR(30) NOT NULL UNIQUE,
  nivel VARCHAR(30) NOT NULL
);

CREATE TABLE alumnos (
  id_alumno INT PRIMARY KEY,
  num_expediente VARCHAR(20) NOT NULL UNIQUE,
  nombre VARCHAR(100) NOT NULL,
  fecha_nac DATE NOT NULL,
  id_curso INT NOT NULL,
  CONSTRAINT fk_alumno_curso FOREIGN KEY (id_curso)
    REFERENCES cursos(id_curso)
);

CREATE TABLE profesores (
  id_profesor INT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  departamento VARCHAR(60) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE
);

CREATE TABLE asignaturas (
  id_asignatura INT PRIMARY KEY,
  codigo VARCHAR(12) NOT NULL UNIQUE,
  nombre VARCHAR(80) NOT NULL,
  horas_semanales INT NOT NULL
);

CREATE TABLE profesor_asignatura (
  id_profesor INT NOT NULL,
  id_asignatura INT NOT NULL,
  curso_academico VARCHAR(9) NOT NULL,
  PRIMARY KEY (id_profesor, id_asignatura, curso_academico),
  CONSTRAINT fk_pa_profesor FOREIGN KEY (id_profesor)
    REFERENCES profesores(id_profesor),
  CONSTRAINT fk_pa_asignatura FOREIGN KEY (id_asignatura)
    REFERENCES asignaturas(id_asignatura)
);

CREATE TABLE matriculas (
  id_matricula INT PRIMARY KEY,
  id_alumno INT NOT NULL,
  id_asignatura INT NOT NULL,
  curso_academico VARCHAR(9) NOT NULL,
  estado VARCHAR(20) NOT NULL,
  CONSTRAINT fk_matricula_alumno FOREIGN KEY (id_alumno)
    REFERENCES alumnos(id_alumno),
  CONSTRAINT fk_matricula_asignatura FOREIGN KEY (id_asignatura)
    REFERENCES asignaturas(id_asignatura)
);

CREATE TABLE notas (
  id_matricula INT NOT NULL,
  evaluacion VARCHAR(10) NOT NULL,
  nota DECIMAL(4,2),
  fecha DATE,
  PRIMARY KEY (id_matricula, evaluacion),
  CONSTRAINT fk_nota_matricula FOREIGN KEY (id_matricula)
    REFERENCES matriculas(id_matricula)
);`,
  },
  {
    id: 'l7case05',
    project: 'rrhh',
    title: 'Transportes Ruta Norte',
    description:
      'Modela una empresa de transporte: conductores, camiones, rutas y entregas a clientes, con su DDL final.',
    steps: [
      {
        kind: 'intro',
        text: 'Ruta Norte reparte por toda la provincia con cuatro camiones y seis conductores. Quieren saber quién lleva qué y cuándo. Vamos paso a paso.',
        explanation:
          'Este caso tiene las dos relaciones de siempre: un N:M (conductor y camión) y un 1:N (ruta y sus entregas).',
      },
      {
        kind: 'entidad',
        text: 'Clasifica las partes de esta frase del parte diario.',
        tokens: [
          { text: 'El conductor Ismael', role: 'entidad' },
          { text: 'lleva el camión 4527-Ñ', role: 'entidad' },
          { text: 'con 320 km de ruta', role: 'atributo' },
          { text: 'el martes a las 6:00', role: 'atributo' },
          { text: 'y va con la radio puesta', role: 'ruido' },
        ],
        explanation:
          'Conductor y Camión son entidades; los kilómetros y la hora de salida son atributos; la radio no se guarda en ninguna columna.',
      },
      {
        kind: 'cardinalidad',
        text: 'Conductores y camiones: aquí está el truco del caso.',
        cardinality: {
          entityA: 'Conductor',
          entityB: 'Camion',
          relationVerb: 'conduce',
          qAToB: '¿Un Conductor puede conducir varios Camiones?',
          ansAToB: true,
          qBToA: '¿Un Camión puede ser conducido por varios Conductores?',
          ansBToA: true,
          result: 'N:M',
        },
        explanation:
          'Ismael hace hoy la ruta del camión 4527-Ñ y mañana coge otro; y cada camión rota entre los seis conductores. N:M con tabla puente CONDUCTOR_CAMION.',
      },
      {
        kind: 'cardinalidad',
        text: 'Ahora una ruta y sus paradas.',
        cardinality: {
          entityA: 'Ruta',
          entityB: 'Entrega',
          relationVerb: 'incluye',
          qAToB: '¿Una Ruta puede incluir varias Entregas?',
          ansAToB: true,
          qBToA: '¿Una Entrega puede pertenecer a varias Rutas?',
          ansBToA: false,
          result: '1:N',
        },
        explanation:
          'La ruta del martes tiene ocho paradas, pero cada entrega se hace en una sola ruta: FK id_ruta en ENTREGA.',
      },
      {
        kind: 'fk',
        text: '¿Cómo dejamos las entregas bien modeladas?',
        fk: {
          question: '¿Cómo modelamos las ENTREGAS de una ruta?',
          options: [
            {
              label: 'Tabla ENTREGA(id_entrega, id_ruta, id_cliente, hora, estado)',
              isCorrect: true,
              explanation:
                'Cada parada es una fila con su ruta y su cliente: histórico completo y consultas sencillas.',
            },
            {
              label: 'Columna paradas en RUTA con los clientes separados por comas',
              isCorrect: false,
              explanation:
                'Rompe 1FN: no puedes marcar una parada como entregada ni contar entregas por cliente.',
            },
            {
              label: 'id_ruta dentro de CLIENTE',
              isCorrect: false,
              explanation:
                'Un cliente recibe muchos pedidos en rutas distintas: una sola columna no guarda el histórico.',
            },
          ],
        },
        explanation:
          'ENTREGA es el lado N de la relación: lleva id_ruta, id_cliente y sus propios atributos (hora prevista, estado).',
      },
      {
        kind: 'resumen',
        text: 'Ruta Norte lista para repartir. Este es el DDL:',
        explanation:
          'Un N:M con puente (conductor-camión) y dos 1:N (ruta-entrega y cliente-entrega): el esqueleto de cualquier empresa de reparto.',
      },
    ],
    ddl: `CREATE TABLE conductores (
  id_conductor INT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  dni VARCHAR(12) NOT NULL UNIQUE,
  carnet VARCHAR(10) NOT NULL,
  telefono VARCHAR(20)
);

CREATE TABLE camiones (
  id_camion INT PRIMARY KEY,
  matricula VARCHAR(12) NOT NULL UNIQUE,
  modelo VARCHAR(60) NOT NULL,
  capacidad_kg INT NOT NULL,
  itv_hasta DATE
);

CREATE TABLE conductor_camion (
  id_conductor INT NOT NULL,
  id_camion INT NOT NULL,
  desde DATE NOT NULL,
  hasta DATE,
  PRIMARY KEY (id_conductor, id_camion, desde),
  CONSTRAINT fk_cc_conductor FOREIGN KEY (id_conductor)
    REFERENCES conductores(id_conductor),
  CONSTRAINT fk_cc_camion FOREIGN KEY (id_camion)
    REFERENCES camiones(id_camion)
);

CREATE TABLE clientes (
  id_cliente INT PRIMARY KEY,
  nombre VARCHAR(120) NOT NULL,
  direccion VARCHAR(200) NOT NULL,
  telefono VARCHAR(20)
);

CREATE TABLE rutas (
  id_ruta INT PRIMARY KEY,
  id_camion INT NOT NULL,
  fecha DATE NOT NULL,
  km DECIMAL(6,1) NOT NULL,
  CONSTRAINT fk_ruta_camion FOREIGN KEY (id_camion)
    REFERENCES camiones(id_camion)
);

CREATE TABLE entregas (
  id_entrega INT PRIMARY KEY,
  id_ruta INT NOT NULL,
  id_cliente INT NOT NULL,
  hora_prevista TIME NOT NULL,
  estado VARCHAR(20) NOT NULL DEFAULT 'PENDIENTE',
  CONSTRAINT fk_entrega_ruta FOREIGN KEY (id_ruta)
    REFERENCES rutas(id_ruta),
  CONSTRAINT fk_entrega_cliente FOREIGN KEY (id_cliente)
    REFERENCES clientes(id_cliente)
);`,
  },
  {
    id: 'l7case06',
    project: 'salud',
    title: 'Hospital San Lucas',
    description:
      'Diseña las plantas, habitaciones, ingresos y estancias de un hospital: pacientes que entran, salen y cambian de cama.',
    steps: [
      {
        kind: 'intro',
        text: 'San Lucas tiene tres plantas, 60 habitaciones y un problema: nadie sabe qué cama ocupó cada paciente. Lo arreglamos con un buen modelo.',
        explanation:
          'La clave aquí es la estancia: une paciente y habitación con fechas propias.',
      },
      {
        kind: 'entidad',
        text: 'Clasifica las partes del parte de ingreso.',
        tokens: [
          { text: 'El paciente Hugo', role: 'entidad' },
          { text: 'ocupa la habitación 312', role: 'entidad' },
          { text: 'desde el 3 de abril', role: 'atributo' },
          { text: 'con diagnóstico de apendicitis', role: 'atributo' },
          { text: 'y su hermana trajo magdalenas', role: 'ruido' },
        ],
        explanation:
          'Paciente y Habitación son entidades; fecha de ingreso y diagnóstico son atributos; las magdalenas no se modelan.',
      },
      {
        kind: 'cardinalidad',
        text: 'Pacientes e ingresos.',
        cardinality: {
          entityA: 'Paciente',
          entityB: 'Ingreso',
          relationVerb: 'genera',
          qAToB: '¿Un Paciente puede tener varios Ingresos?',
          ansAToB: true,
          qBToA: '¿Un Ingreso puede ser de varios Pacientes?',
          ansBToA: false,
          result: '1:N',
        },
        explanation:
          'Hugo puede volver en diciembre con otra apendicitis (ojalá no), pero cada ingreso es de una sola persona: FK id_paciente en INGRESO.',
      },
      {
        kind: 'cardinalidad',
        text: 'Y ahora pacientes con habitaciones: cuidado, que aquí hay historia.',
        cardinality: {
          entityA: 'Habitacion',
          entityB: 'Paciente',
          relationVerb: 'alberga a',
          qAToB: '¿Una Habitación puede albergar varios Pacientes a lo largo del tiempo?',
          ansAToB: true,
          qBToA: '¿Un Paciente puede pasar por varias Habitaciones?',
          ansBToA: true,
          result: 'N:M',
        },
        explanation:
          'La 312 ha tenido cientos de pacientes y Hugo pasó de urgencias a la 312 y luego a la 208: N:M, resuelto con la tabla ESTANCIA (con fecha de entrada y de salida).',
      },
      {
        kind: 'fk',
        text: 'Última pieza: ¿dónde va la clave de la habitación?',
        fk: {
          question: '¿En qué tabla va id_habitacion?',
          options: [
            {
              label: 'En la tabla ESTANCIA, junto a id_ingreso',
              isCorrect: true,
              explanation:
                'Cada estancia es un tramo: qué paciente, en qué cama y entre qué fechas. Ahí vive la FK.',
            },
            {
              label: 'En la tabla PACIENTE',
              isCorrect: false,
              explanation:
                'Solo cabría la última cama: perderías todo el recorrido del paciente por el hospital.',
            },
            {
              label: 'En la tabla HABITACION',
              isCorrect: false,
              explanation:
                'Una habitación tiene una sola columna para paciente: en cuanto entra el segundo, se pisa el dato.',
            },
          ],
        },
        explanation:
          'ESTANCIA es la tabla puente con atributos: id_ingreso, id_habitacion, fecha_entrada y fecha_alta.',
      },
      {
        kind: 'resumen',
        text: 'Hospital modelado: ahora sí se sabe quién durmió dónde. Aquí el DDL:',
        explanation:
          'Plantas, habitaciones, médicos, pacientes, ingresos y estancias: cubre urgencias, plantas y altas sin perder historial.',
      },
    ],
    ddl: `CREATE TABLE plantas (
  id_planta INT PRIMARY KEY,
  nombre VARCHAR(40) NOT NULL UNIQUE,
  responsable VARCHAR(100)
);

CREATE TABLE habitaciones (
  id_habitacion INT PRIMARY KEY,
  id_planta INT NOT NULL,
  numero VARCHAR(10) NOT NULL UNIQUE,
  camas INT NOT NULL,
  CONSTRAINT fk_hab_planta FOREIGN KEY (id_planta)
    REFERENCES plantas(id_planta)
);

CREATE TABLE medicos (
  id_medico INT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  num_colegiado VARCHAR(20) NOT NULL UNIQUE,
  especialidad VARCHAR(60) NOT NULL
);

CREATE TABLE pacientes (
  id_paciente INT PRIMARY KEY,
  num_historia VARCHAR(20) NOT NULL UNIQUE,
  nombre VARCHAR(100) NOT NULL,
  fecha_nac DATE NOT NULL,
  telefono VARCHAR(20)
);

CREATE TABLE ingresos (
  id_ingreso INT PRIMARY KEY,
  id_paciente INT NOT NULL,
  id_medico INT NOT NULL,
  fecha_ingreso DATETIME NOT NULL,
  diagnostico VARCHAR(200) NOT NULL,
  CONSTRAINT fk_ing_paciente FOREIGN KEY (id_paciente)
    REFERENCES pacientes(id_paciente),
  CONSTRAINT fk_ing_medico FOREIGN KEY (id_medico)
    REFERENCES medicos(id_medico)
);

CREATE TABLE estancias (
  id_estancia INT PRIMARY KEY,
  id_ingreso INT NOT NULL,
  id_habitacion INT NOT NULL,
  fecha_entrada DATETIME NOT NULL,
  fecha_salida DATETIME,
  CONSTRAINT fk_est_ingreso FOREIGN KEY (id_ingreso)
    REFERENCES ingresos(id_ingreso),
  CONSTRAINT fk_est_habitacion FOREIGN KEY (id_habitacion)
    REFERENCES habitaciones(id_habitacion)
);`,
  },
  {
    id: 'l7case07',
    project: 'ecommerce',
    title: 'Repuestos MotoParts',
    description:
      'Diseña la tienda de repuestos de moto: proveedores, piezas, pedidos y líneas de pedido con su precio congelado.',
    steps: [
      {
        kind: 'intro',
        text: 'MotoParts vende 4.000 referencias a talleres de toda España. Quieren dejar el Excel de pedidos. Ojo al precio: ahí se pierde dinero.',
        explanation:
          'Este caso enseña el atributo de la relación: el precio del día vive en la línea del pedido, no en la pieza.',
      },
      {
        kind: 'entidad',
        text: 'Clasifica esta línea de un pedido.',
        tokens: [
          { text: 'El taller Rueda Libre', role: 'entidad' },
          { text: 'pide 4 filtros de aceite', role: 'entidad' },
          { text: 'a 7,90 € la unidad', role: 'atributo' },
          { text: 'el 14 de mayo', role: 'atributo' },
          { text: 'y pregunta si hay descuento por volumen', role: 'ruido' },
        ],
        explanation:
          'Cliente y Pieza son entidades; precio y fecha son atributos; la pregunta del taller no se guarda, se responde.',
      },
      {
        kind: 'cardinalidad',
        text: 'Proveedores y piezas.',
        cardinality: {
          entityA: 'Proveedor',
          entityB: 'Pieza',
          relationVerb: 'suministra',
          qAToB: '¿Un Proveedor puede suministrar varias Piezas?',
          ansAToB: true,
          qBToA: '¿Una Pieza puede venir de varios Proveedores?',
          ansBToA: true,
          result: 'N:M',
        },
        explanation:
          'El filtro de aceite lo compran a dos fabricantes para no quedarse sin stock: N:M con tabla puente que guarda precio de compra y plazo.',
      },
      {
        kind: 'cardinalidad',
        text: 'Pedidos y piezas: la relación del dinero.',
        cardinality: {
          entityA: 'Pedido',
          entityB: 'Pieza',
          relationVerb: 'incluye',
          qAToB: '¿Un Pedido puede incluir varias Piezas?',
          ansAToB: true,
          qBToA: '¿Una Pieza puede aparecer en varios Pedidos?',
          ansBToA: true,
          result: 'N:M',
        },
        explanation:
          'El pedido del taller lleva filtros, bujías y una cadena; y cada pieza se vende en miles de pedidos: N:M con tabla LINEA_PEDIDO.',
      },
      {
        kind: 'fk',
        text: '¿Y el precio al que se vendió cada pieza?',
        fk: {
          question: '¿Dónde guardamos el precio de venta de una pieza en un pedido?',
          options: [
            {
              label: 'En LINEA_PEDIDO, junto a cantidad y descuento',
              isCorrect: true,
              explanation:
                'Es el atributo de la relación: cada pedido congela el precio de ese día aunque mañana suba la tarifa.',
            },
            {
              label: 'En la tabla PIEZA, en una columna precio',
              isCorrect: false,
              explanation:
                'Si el precio cambia, todos los pedidos antiguos cambian de importe: la factura de enero deja de cuadrar.',
            },
            {
              label: 'En la tabla PEDIDO, en una columna total',
              isCorrect: false,
              explanation:
                'Solo tienes el total: no puedes saber cuántas unidades de cada pieza se vendieron.',
            },
          ],
        },
        explanation:
          'LINEA_PEDIDO(id_pedido, id_pieza, cantidad, precio_unitario, descuento) es la tabla puente con atributos: el corazón de la tienda.',
      },
      {
        kind: 'resumen',
        text: 'MotoParts lista para facturar. Aquí está el DDL:',
        explanation:
          'Dos N:M con atributos (proveedor-pieza y pedido-pieza) y dos 1:N: el patrón de cualquier tienda online.',
      },
    ],
    ddl: `CREATE TABLE proveedores (
  id_proveedor INT PRIMARY KEY,
  nombre VARCHAR(120) NOT NULL,
  cif VARCHAR(12) NOT NULL UNIQUE,
  email VARCHAR(150),
  telefono VARCHAR(20)
);

CREATE TABLE piezas (
  id_pieza INT PRIMARY KEY,
  referencia VARCHAR(30) NOT NULL UNIQUE,
  nombre VARCHAR(120) NOT NULL,
  categoria VARCHAR(60) NOT NULL,
  stock INT NOT NULL DEFAULT 0
);

CREATE TABLE proveedor_pieza (
  id_proveedor INT NOT NULL,
  id_pieza INT NOT NULL,
  precio_compra DECIMAL(8,2) NOT NULL,
  plazo_dias INT NOT NULL,
  PRIMARY KEY (id_proveedor, id_pieza),
  CONSTRAINT fk_pp_proveedor FOREIGN KEY (id_proveedor)
    REFERENCES proveedores(id_proveedor),
  CONSTRAINT fk_pp_pieza FOREIGN KEY (id_pieza)
    REFERENCES piezas(id_pieza)
);

CREATE TABLE clientes (
  id_cliente INT PRIMARY KEY,
  nombre VARCHAR(120) NOT NULL,
  nif VARCHAR(12) NOT NULL UNIQUE,
  direccion VARCHAR(200) NOT NULL
);

CREATE TABLE pedidos (
  id_pedido INT PRIMARY KEY,
  id_cliente INT NOT NULL,
  fecha DATETIME NOT NULL,
  estado VARCHAR(20) NOT NULL DEFAULT 'PENDIENTE',
  CONSTRAINT fk_pedido_cliente FOREIGN KEY (id_cliente)
    REFERENCES clientes(id_cliente)
);

CREATE TABLE lineas_pedido (
  id_pedido INT NOT NULL,
  id_pieza INT NOT NULL,
  cantidad INT NOT NULL CHECK (cantidad > 0),
  precio_unitario DECIMAL(8,2) NOT NULL,
  descuento DECIMAL(4,2) NOT NULL DEFAULT 0,
  PRIMARY KEY (id_pedido, id_pieza),
  CONSTRAINT fk_lp_pedido FOREIGN KEY (id_pedido)
    REFERENCES pedidos(id_pedido),
  CONSTRAINT fk_lp_pieza FOREIGN KEY (id_pieza)
    REFERENCES piezas(id_pieza)
);`,
  },
  {
    id: 'l7case08',
    project: 'educacion',
    title: 'Biblioteca del Instituto',
    description:
      'Modela la biblioteca del centro: libros, ejemplares, alumnos y préstamos con fecha de devolución y sanción.',
    steps: [
      {
        kind: 'intro',
        text: 'La biblioteca del Instituto Educa pierde libros cada curso. Quieren saber quién tiene cada ejemplar y cuándo toca devolverlo.',
        explanation:
          'La idea nueva de este caso: el libro no es el ejemplar. Un título, muchas copias.',
      },
      {
        kind: 'entidad',
        text: 'Clasifica esta frase del mostrador.',
        tokens: [
          { text: 'La alumna Nuria', role: 'entidad' },
          { text: 'se lleva el ejemplar 007 de El Quijote', role: 'entidad' },
          { text: 'durante 15 días', role: 'atributo' },
          { text: 'con la devolución el 22 de mayo', role: 'atributo' },
          { text: 'y la mochila a reventar', role: 'ruido' },
        ],
        explanation:
          'Alumna y Ejemplar son entidades; el plazo y la fecha de devolución son atributos; la mochila no entra en la BD.',
      },
      {
        kind: 'cardinalidad',
        text: 'Títulos y ejemplares: el concepto que más se falla.',
        cardinality: {
          entityA: 'Libro',
          entityB: 'Ejemplar',
          relationVerb: 'tiene',
          qAToB: '¿Un Libro puede tener varios Ejemplares?',
          ansAToB: true,
          qBToA: '¿Un Ejemplar puede corresponder a varios Libros?',
          ansBToA: false,
          result: '1:N',
        },
        explanation:
          'Del Quijote hay seis copias, pero cada copia es de un solo título: FK id_libro en EJEMPLAR. Sin esta tabla, prestas un libro inexistente.',
      },
      {
        kind: 'cardinalidad',
        text: 'Y alumnos con ejemplares.',
        cardinality: {
          entityA: 'Alumno',
          entityB: 'Ejemplar',
          relationVerb: 'toma prestado',
          qAToB: '¿Un Alumno puede tomar prestados varios Ejemplares a lo largo del curso?',
          ansAToB: true,
          qBToA: '¿Un Ejemplar puede pasar por varios Alumnos?',
          ansBToA: true,
          result: 'N:M',
        },
        explanation:
          'Nuria se lleva tres libros hoy y el Quijote 007 pasará por muchas manos: N:M con la tabla PRESTAMO, que guarda las fechas.',
      },
      {
        kind: 'fk',
        text: '¿Dónde ponemos la clave del ejemplar?',
        fk: {
          question: '¿En qué tabla va id_ejemplar?',
          options: [
            {
              label: 'En la tabla PRESTAMO, junto a id_alumno y las fechas',
              isCorrect: true,
              explanation:
                'Cada préstamo es un evento: qué ejemplar, qué alumno, desde cuándo y hasta cuándo.',
            },
            {
              label: 'En la tabla ALUMNO, en una columna ejemplares',
              isCorrect: false,
              explanation:
                'Rompe 1FN y no guarda fechas: no sabrías qué está vencido ni quién lo tiene ahora.',
            },
            {
              label: 'En la tabla LIBRO, en una columna id_alumno',
              isCorrect: false,
              explanation:
                'Mezcla título con préstamo: el Quijote tiene seis copias y cada una va con una persona distinta.',
            },
          ],
        },
        explanation:
          'PRESTAMO(id_prestamo, id_ejemplar, id_alumno, fecha_entrega, fecha_devolucion, devuelto) es la tabla puente con atributos.',
      },
      {
        kind: 'resumen',
        text: 'Biblioteca modelada. Este es el DDL:',
        explanation:
          'Libros, ejemplares, alumnos y préstamos: sabes qué copia tiene cada persona y cuándo vence el plazo.',
      },
    ],
    ddl: `CREATE TABLE libros (
  id_libro INT PRIMARY KEY,
  isbn VARCHAR(20) NOT NULL UNIQUE,
  titulo VARCHAR(150) NOT NULL,
  autor VARCHAR(120) NOT NULL,
  categoria VARCHAR(60) NOT NULL
);

CREATE TABLE ejemplares (
  id_ejemplar INT PRIMARY KEY,
  id_libro INT NOT NULL,
  codigo VARCHAR(20) NOT NULL UNIQUE,
  estado VARCHAR(20) NOT NULL DEFAULT 'BUENO',
  CONSTRAINT fk_ejemplar_libro FOREIGN KEY (id_libro)
    REFERENCES libros(id_libro)
);

CREATE TABLE alumnos (
  id_alumno INT PRIMARY KEY,
  num_expediente VARCHAR(20) NOT NULL UNIQUE,
  nombre VARCHAR(100) NOT NULL,
  curso VARCHAR(30) NOT NULL,
  email VARCHAR(150)
);

CREATE TABLE prestamos (
  id_prestamo INT PRIMARY KEY,
  id_ejemplar INT NOT NULL,
  id_alumno INT NOT NULL,
  fecha_entrega DATE NOT NULL,
  fecha_devolucion DATE NOT NULL,
  devuelto BOOLEAN NOT NULL DEFAULT FALSE,
  CONSTRAINT fk_prestamo_ejemplar FOREIGN KEY (id_ejemplar)
    REFERENCES ejemplares(id_ejemplar),
  CONSTRAINT fk_prestamo_alumno FOREIGN KEY (id_alumno)
    REFERENCES alumnos(id_alumno)
);`,
  },
];
