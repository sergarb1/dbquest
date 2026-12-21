import type { FullCase } from '../types/dbquest';

/**
 * Nivel 7 — Casos completos de principio a fin + DDL.
 * Un caso por proyecto: Clínica Veterinaria (Salud), Plataforma de Streaming
 * (E-commerce & Streaming), Gestión de Personal (RR. HH.) e Instituto (Educación).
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
];
