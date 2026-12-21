import type { DesignChallenge } from '../types/dbquest';

/**
 * Nivel 6 — Decide las tablas: varias decisiones de diseño por reto, dos opciones
 * en cada una y solo una es la buena. 12 retos: 3 por proyecto.
 */
export const level6Tables: DesignChallenge[] = [
  // ───────────────────────────── RR. HH. ─────────────────────────────
  {
    id: 'l6t01',
    project: 'rrhh',
    scenario: 'RR. HH. · Plantilla',
    title: 'Empleado, departamento y proyectos',
    description:
      'Vas a montar la BD de la plantilla. En cada decisión elige cómo lo guardarías y después acepta el diseño.',
    decisions: [
      {
        question: '¿Dónde guardas el nombre del departamento de cada empleado?',
        options: [
          {
            label: 'Columna de texto en EMPLEADO',
            detail: 'EMPLEADO(id_empleado, nombre, nombre_depto)',
            isCorrect: false,
            explanation:
              'Repetirías el nombre del departamento en cada empleado. Si el departamento cambia de nombre, tendrías que tocar cientos de filas y aun así quedarían desincronizadas.',
          },
          {
            label: 'Tabla DEPARTAMENTO con FK en EMPLEADO',
            detail: 'DEPARTAMENTO(id_departamento, nombre) · EMPLEADO(…, id_departamento FK)',
            isCorrect: true,
            explanation:
              'El departamento es una entidad con ficha propia: se guarda una vez y cada empleado lo referencia con su clave ajena.',
          },
        ],
      },
      {
        question:
          'Un empleado puede estar en varios proyectos y un proyecto tiene varios empleados. ¿Cómo lo modelas?',
        options: [
          {
            label: 'Columna proyectos con los ids separados por comas',
            detail: 'EMPLEADO(…, proyectos = "3, 7, 12")',
            isCorrect: false,
            explanation:
              'Un valor con varios datos en una celda rompe la 1FN: no puedes hacer JOIN con PROYECTO ni comprobar integridad.',
          },
          {
            label: 'Tabla intermedia EMPLEADO_PROYECTO',
            detail: 'EMPLEADO_PROYECTO(id_empleado PK+FK, id_proyecto PK+FK)',
            isCorrect: true,
            explanation:
              'Es un N:M: se rompe con una tabla puente que tiene las dos FK como PK compuesta.',
          },
        ],
      },
      {
        question: '¿Qué usas como clave primaria de EMPLEADO?',
        options: [
          {
            label: 'El DNI del empleado',
            detail: 'EMPLEADO(dni PK, nombre, …)',
            isCorrect: false,
            explanation:
              'El DNI es único, pero es un dato sensible y puede cambiar (NIE, errores de grabación). Si es PK, cambiarlo obliga a reescribir todas las FK. Mejor un id interno y el DNI con UNIQUE.',
          },
          {
            label: 'Un id_empleado numérico interno',
            detail: 'EMPLEADO(id_empleado PK, dni UNIQUE, nombre, …)',
            isCorrect: true,
            explanation:
              'La PK surrogate no cambia nunca y es pequeña. El DNI se guarda aparte con una restricción UNIQUE.',
          },
        ],
      },
    ],
    finalTables: [
      { name: 'DEPARTAMENTO', cols: ['id_departamento PK', 'nombre'] },
      { name: 'EMPLEADO', cols: ['id_empleado PK', 'dni UNIQUE', 'nombre', 'id_departamento FK'] },
      { name: 'PROYECTO', cols: ['id_proyecto PK', 'nombre'] },
      { name: 'EMPLEADO_PROYECTO', cols: ['id_empleado PK+FK', 'id_proyecto PK+FK'] },
    ],
    successExplanation:
      'Separar el departamento evita repetir datos, el puente resuelve el N:M y el id interno como PK te da estabilidad. Un diseño así aguanta años.',
    wrongExplanation:
      'Revisa cada decisión: los datos que se repiten van a su propia tabla, los N:M necesitan tabla puente y la PK no debe cambiar con el tiempo.',
  },
  {
    id: 'l6t02',
    project: 'rrhh',
    scenario: 'RR. HH. · Nóminas',
    title: 'Nómina mensual y conceptos',
    description:
      'Cada mes se paga a toda la plantilla con varios conceptos (salario base, complementos, IRPF). Decide las tablas.',
    decisions: [
      {
        question: '¿Cómo guardas las nóminas de cada mes?',
        options: [
          {
            label: 'Una tabla NOMINA con una fila por empleado y mes',
            detail: 'NOMINA(id_nomina PK, id_empleado FK, mes, anio, total)',
            isCorrect: true,
            explanation:
              'Cada nómina es un hecho con fecha: una fila por empleado y mes. Así crece solo, sin tocar el diseño.',
          },
          {
            label: 'Columnas nomina_enero, nomina_febrero… en EMPLEADO',
            detail: 'EMPLEADO(…, nomina_enero, nomina_febrero, …)',
            isCorrect: false,
            explanation:
              'Se te queda el diseño anclado a doce columnas y no cabe un mes más ni un concepto nuevo. Es el clásico diseño de hoja de Excel.',
          },
        ],
      },
      {
        question: '¿Dónde guardas el IBAN de cobro?',
        options: [
          {
            label: 'En EMPLEADO',
            detail: 'EMPLEADO(…, iban)',
            isCorrect: true,
            explanation:
              'El IBAN es del empleado, no de la nómina. Si lo guardas en NOMINA lo repites todos los meses y se desincroniza.',
          },
          {
            label: 'En NOMINA',
            detail: 'NOMINA(…, iban)',
            isCorrect: false,
            explanation:
              'Repetirías el mismo IBAN en cada nómina. Un dato de otro tema (el empleado) no vive en la nómina.',
          },
        ],
      },
      {
        question:
          'Una nómina tiene varios conceptos y cada concepto pertenece a un solo mes. ¿Dónde va la FK?',
        options: [
          {
            label: 'En NOMINA',
            detail: 'NOMINA(…, contrato)',
            isCorrect: false,
            explanation:
              'Estás poniendo la FK en el lado 1. Si los conceptos viven en NOMINA, acabarás con una columna con listas con comas.',
          },
          {
            label: 'En NOMINA_CONCEPTO, que apunta a NOMINA',
            detail: 'NOMINA_CONCEPTO(id_nomina_concepto PK, id_nomina FK, concepto, importe)',
            isCorrect: true,
            explanation:
              'NOMINA 1:N NOMINA_CONCEPTO: la FK vive en el lado N, junto al importe de cada concepto.',
          },
        ],
      },
    ],
    finalTables: [
      { name: 'EMPLEADO', cols: ['id_empleado PK', 'nombre', 'iban'] },
      {
        name: 'NOMINA',
        cols: ['id_nomina PK', 'id_empleado FK', 'mes', 'anio', 'total'],
      },
      {
        name: 'NOMINA_CONCEPTO',
        cols: ['id_nomina_concepto PK', 'id_nomina FK', 'concepto', 'importe'],
      },
    ],
    successExplanation:
      'Una fila por nómina, el IBAN en la ficha del empleado y los conceptos en su propia tabla: nada se repite y todo se puede sumar por meses.',
    wrongExplanation:
      'Repasa las tres decisiones: los hechos van en su tabla, los datos del empleado en su ficha y la FK siempre en el lado N.',
  },
  {
    id: 'l6t03',
    project: 'rrhh',
    scenario: 'RR. HH. · Ausencias',
    title: 'Bajas, vacaciones y permisos',
    description:
      'La gestoría quiere saber qué días falta cada empleado y por qué. Decide las tablas antes de crear nada.',
    decisions: [
      {
        question: '¿El tipo de ausencia como texto libre o como tabla propia?',
        options: [
          {
            label: 'Texto libre en AUSENCIA',
            detail: 'AUSENCIA(…, tipo = "vacaciones")',
            isCorrect: false,
            explanation:
              'Cada uno escribe el tipo a su manera: «vacaciones», «vacac.», «VAC». Un dato que se repite y se escribe a mano pide tabla propia.',
          },
          {
            label: 'Tabla TIPO_AUSENCIA con FK en AUSENCIA',
            detail: 'TIPO_AUSENCIA(id_tipo PK, nombre) · AUSENCIA(…, id_tipo FK)',
            isCorrect: true,
            explanation:
              'El catálogo de tipos se guarda una vez y la ausencia lo referencia. Los errores de escritura desaparecen.',
          },
        ],
      },
      {
        question: 'Un empleado falta tres días seguidos. ¿Cómo lo guardas?',
        options: [
          {
            label: 'Una columna con el total de días en EMPLEADO',
            detail: 'EMPLEADO(…, dias_ausencia)',
            isCorrect: false,
            explanation:
              'Pierdes qué días faltó, y eso es justo lo que pide la ley y lo que necesitas para cuadrar turnos.',
          },
          {
            label: 'Una fila por ausencia con fecha_inicio y fecha_fin',
            detail: 'AUSENCIA(id_ausencia PK, id_empleado FK, id_tipo FK, inicio, fin)',
            isCorrect: true,
            explanation:
              'Cada ausencia es un periodo con principio y fin. Con dos fechas puedes calcular los días con SQL cuando haga falta.',
          },
        ],
      },
      {
        question: 'Quieres saber cuántos días de ausencia lleva cada empleado este año. ¿Cómo lo obtienes?',
        options: [
          {
            label: 'Se calcula con una consulta a partir de las fechas',
            detail: 'SELECT … SUM(fin - inicio)',
            isCorrect: true,
            explanation:
              'Un dato que se puede calcular no se guarda: si lo guardas, acaba desincronizado con las fechas reales.',
          },
          {
            label: 'Columna dias_totales_anio en EMPLEADO que se actualiza a mano',
            detail: 'EMPLEADO(…, dias_totales_anio)',
            isCorrect: false,
            explanation:
              'Ese dato depende de las ausencias. Actualizarlo a mano es pedir que algún día mienta.',
          },
        ],
      },
    ],
    finalTables: [
      { name: 'EMPLEADO', cols: ['id_empleado PK', 'nombre'] },
      { name: 'TIPO_AUSENCIA', cols: ['id_tipo PK', 'nombre'] },
      {
        name: 'AUSENCIA',
        cols: ['id_ausencia PK', 'id_empleado FK', 'id_tipo FK', 'inicio', 'fin'],
      },
    ],
    successExplanation:
      'Catálogo de tipos aparte, una fila por ausencia y los totales calculados. La 1FN y la 3FN ya no tienen por dónde atacar.',
    wrongExplanation:
      'Ojo: los catálogos repetidos van a su tabla, los hechos con fechas se guardan uno por ausencia y lo calculable no se almacena.',
  },

  // ───────────────────────────── Salud ─────────────────────────────
  {
    id: 'l6t04',
    project: 'salud',
    scenario: 'Salud · Clínica veterinaria',
    title: 'Clientes, mascotas y consultas',
    description:
      'La clínica quiere guardar dueños, mascotas, veterinarios y consultas. Toma tres decisiones de diseño y acepta.',
    decisions: [
      {
        question: '¿Dónde guardas los datos del dueño de cada mascota?',
        options: [
          {
            label: 'En la ficha de la mascota',
            detail: 'MASCOTA(id_mascota, nombre, dueño_nombre, dueño_telefono)',
            isCorrect: false,
            explanation:
              'Si un cliente tiene tres mascotas, repites su nombre y su teléfono tres veces. Si cambia el teléfono, hay que tocar tres filas.',
          },
          {
            label: 'En una tabla CLIENTE con FK en MASCOTA',
            detail: 'CLIENTE(id_cliente PK, nombre, telefono) · MASCOTA(…, id_cliente FK)',
            isCorrect: true,
            explanation:
              'El dueño es una entidad propia: una ficha por cliente y cada mascota apunta a su dueño con la FK.',
          },
        ],
      },
      {
        question: '¿Cómo guardas la edad de la mascota?',
        options: [
          {
            label: 'Columna edad en MASCOTA',
            detail: 'MASCOTA(…, edad)',
            isCorrect: false,
            explanation:
              'La edad caduca: cada año habría que actualizar todas las filas. Guarda la fecha de nacimiento y calcula la edad cuando la pidas.',
          },
          {
            label: 'Columna fecha_nacimiento en MASCOTA',
            detail: 'MASCOTA(…, fecha_nacimiento)',
            isCorrect: true,
            explanation:
              'La fecha de nacimiento no cambia nunca. La edad se obtiene con una resta en la consulta.',
          },
        ],
      },
      {
        question:
          'Un veterinario atiende muchas consultas y una consulta puede ser atendida por varios veterinarios. ¿Cómo lo resuelves?',
        options: [
          {
            label: 'Columna id_veterinario en CONSULTA',
            detail: 'CONSULTA(…, id_veterinario FK)',
            isCorrect: false,
            explanation:
              'Eso solo admite un veterinario por consulta. Cuando una operación necesita dos, te quedas sin diseño.',
          },
          {
            label: 'Tabla intermedia CONSULTA_VETERINARIO',
            detail: 'CONSULTA_VETERINARIO(id_consulta PK+FK, id_veterinario PK+FK)',
            isCorrect: true,
            explanation:
              'Veterinario–Consulta es N:M: se rompe con una tabla puente con las dos FK como PK compuesta.',
          },
        ],
      },
    ],
    finalTables: [
      { name: 'CLIENTE', cols: ['id_cliente PK', 'nombre', 'telefono'] },
      { name: 'MASCOTA', cols: ['id_mascota PK', 'nombre', 'fecha_nacimiento', 'id_cliente FK'] },
      { name: 'VETERINARIO', cols: ['id_veterinario PK', 'nombre'] },
      { name: 'CONSULTA', cols: ['id_consulta PK', 'id_mascota FK', 'fecha', 'motivo'] },
      {
        name: 'CONSULTA_VETERINARIO',
        cols: ['id_consulta PK+FK', 'id_veterinario PK+FK'],
      },
    ],
    successExplanation:
      'Cliente y mascota quedan separados, la edad se calcula desde la fecha y el N:M tiene su puente. El dibujo ya es un modelo de verdad.',
    wrongExplanation:
      'Los datos del dueño no van en la mascota, la edad se calcula y un N:M necesita tabla puente.',
  },
  {
    id: 'l6t05',
    project: 'salud',
    scenario: 'Salud · Consultas',
    title: 'Especialidades, diagnóstico y precio',
    description:
      'Ahora toca afinar la tabla CONSULTA. Decide qué se queda dentro y qué sale a su propia tabla.',
    decisions: [
      {
        question: 'La especialidad del veterinario (cirugía, dermatología…). ¿Texto libre o tabla?',
        options: [
          {
            label: 'Tabla ESPECIALIDAD con FK en VETERINARIO',
            detail: 'ESPECIALIDAD(id_especialidad PK, nombre) · VETERINARIO(…, id_especialidad FK)',
            isCorrect: true,
            explanation:
              'La especialidad es un catálogo corto y compartido: se guarda una vez y se referencia. Un veterinario tiene una especialidad principal.',
          },
          {
            label: 'Texto libre en VETERINARIO',
            detail: 'VETERINARIO(…, especialidad = "derma")',
            isCorrect: false,
            explanation:
              'Cada uno escribe lo suyo («derma», «Dermatología», «derma. quirúrgica») y no puedes filtrar por especialidad sin diccionario.',
          },
        ],
      },
      {
        question: 'Cada consulta tiene un diagnóstico y un tratamiento. ¿Los creas como tablas aparte?',
        options: [
          {
            label: 'Columnas de texto dentro de CONSULTA',
            detail: 'CONSULTA(…, diagnostico TEXT, tratamiento TEXT)',
            isCorrect: true,
            explanation:
              'En este modelo una consulta tiene un diagnóstico y un tratamiento. No hay N:M, así que no inventes tablas: la complejidad extra no aporta nada.',
          },
          {
            label: 'Tablas DIAGNOSTICO y TRATAMIENTO con FK cruzadas aunque cada consulta solo tenga uno',
            detail: 'CONSULTA ↔ DIAGNOSTICO ↔ TRATAMIENTO',
            isCorrect: false,
            explanation:
              'Sobremodelar también es un error: acabas con tres JOIN para leer una consulta cuando un par de columnas basta.',
          },
        ],
      },
      {
        question: '¿Dónde guardas el importe que se cobró por la consulta?',
        options: [
          {
            label: 'En CONSULTA',
            detail: 'CONSULTA(…, importe DECIMAL)',
            isCorrect: true,
            explanation:
              'El precio es del servicio prestado ese día: es un hecho de la consulta.',
          },
          {
            label: 'En MASCOTA',
            detail: 'MASCOTA(…, importe)',
            isCorrect: false,
            explanation:
              'La mascota no tiene un precio: tiene muchas visitas con importes distintos. El dato pertenece a la consulta.',
          },
        ],
      },
    ],
    finalTables: [
      { name: 'ESPECIALIDAD', cols: ['id_especialidad PK', 'nombre'] },
      {
        name: 'VETERINARIO',
        cols: ['id_veterinario PK', 'nombre', 'id_especialidad FK'],
      },
      {
        name: 'CONSULTA',
        cols: ['id_consulta PK', 'id_mascota FK', 'fecha', 'diagnostico', 'tratamiento', 'importe'],
      },
    ],
    successExplanation:
      'Catálogos aparte, lo que es uno solo se queda como columna y el importe vive donde ocurre el hecho. Ni de menos, ni de más.',
    wrongExplanation:
      'Un catálogo que se repite va a su tabla, pero no crees tablas para datos que son de uno en uno, y cada importe va en la consulta.',
  },
  {
    id: 'l6t06',
    project: 'salud',
    scenario: 'Salud · Historial',
    title: 'Alergias y teléfono del paciente',
    description:
      'El historial necesita guardar alergias y datos de contacto. Decide cómo, sin repetir datos por todas partes.',
    decisions: [
      {
        question:
          'Un paciente puede tener varias alergias y una alergia afecta a varios pacientes. ¿Cómo lo guardas?',
        options: [
          {
            label: 'Columna alergias con la lista separada por comas',
            detail: 'PACIENTE(…, alergias = "penicilina, polen")',
            isCorrect: false,
            explanation:
              'Varios valores en una celda: rompe la 1FN, no puedes contar cuántos pacientes son alérgicos a la penicilina y las erratas campan a sus anchas.',
          },
          {
            label: 'Tabla intermedia PACIENTE_ALERGIA',
            detail: 'PACIENTE_ALERGIA(id_paciente PK+FK, id_alergia PK+FK)',
            isCorrect: true,
            explanation:
              'Paciente–Alergia es N:M: tabla puente con las dos FK como PK compuesta.',
          },
        ],
      },
      {
        question: '¿Cómo guardas cada alergia: texto libre en el puente o tabla de alergias?',
        options: [
          {
            label: 'Tabla ALERGIA y el puente apunta a ella',
            detail: 'ALERGIA(id_alergia PK, nombre) · PACIENTE_ALERGIA(…, id_alergia FK)',
            isCorrect: true,
            explanation:
              'La alergia es un catálogo compartido: se escribe una vez y todos los pacientes la referencian.',
          },
          {
            label: 'Columna nombre_alergia de texto dentro del puente',
            detail: 'PACIENTE_ALERGIA(id_paciente, nombre_alergia)',
            isCorrect: false,
            explanation:
              'Dos pacientes alérgicos a lo mismo quedarían como dos textos distintos y no podrías agruparlos.',
          },
        ],
      },
      {
        question: 'El paciente cambia de teléfono. ¿Dónde estaba guardado?',
        options: [
          {
            label: 'En una columna de cada CONSULTA',
            detail: 'CONSULTA(…, telefono_paciente)',
            isCorrect: false,
            explanation:
              'El teléfono se repetiría en cada visita. Si cambia, las consultas antiguas guardarían uno y las nuevas otro: un desastre para avisar de resultados.',
          },
          {
            label: 'En la tabla PACIENTE',
            detail: 'PACIENTE(…, telefono)',
            isCorrect: true,
            explanation:
              'Es un dato del paciente: se guarda una vez y todas las consultas lo leen a través de la FK.',
          },
        ],
      },
    ],
    finalTables: [
      { name: 'PACIENTE', cols: ['id_paciente PK', 'nombre', 'telefono'] },
      { name: 'ALERGIA', cols: ['id_alergia PK', 'nombre'] },
      {
        name: 'PACIENTE_ALERGIA',
        cols: ['id_paciente PK+FK', 'id_alergia PK+FK', 'gravedad'],
      },
    ],
    successExplanation:
      'El N:M con su puente, el catálogo de alergias aparte y el teléfono en la ficha del paciente. El historial ya no repite datos.',
    wrongExplanation:
      'Una lista dentro de una celda nunca es buena idea, los catálogos se guardan una vez y los datos personales viven en la ficha del paciente.',
  },

  // ─────────────────────── E-commerce & Streaming ───────────────────────
  {
    id: 'l6t07',
    project: 'ecommerce',
    scenario: 'E-commerce · Catálogo',
    title: 'Productos, categorías y precios',
    description:
      'La tienda tiene productos, categorías y pedidos. Decide tres cosas antes de escribir el CREATE TABLE.',
    decisions: [
      {
        question:
          'Un producto puede estar en varias categorías y una categoría agrupa muchos productos. ¿Cómo lo modelas?',
        options: [
          {
            label: 'Columna categoria en PRODUCTO',
            detail: 'PRODUCTO(…, categoria = "Hogar")',
            isCorrect: false,
            explanation:
              'Solo admite una categoría por producto. Las ofertas cruzadas (un producto en «Hogar» y en «Ofertas») se quedan fuera del modelo.',
          },
          {
            label: 'Tabla intermedia PRODUCTO_CATEGORIA',
            detail: 'PRODUCTO_CATEGORIA(id_producto PK+FK, id_categoria PK+FK)',
            isCorrect: true,
            explanation:
              'Producto–Categoría es N:M: tabla puente con las dos FK como PK compuesta.',
          },
        ],
      },
      {
        question:
          'Un producto puede cambiar de precio cada semana. ¿Dónde guardas el precio que pagó el cliente?',
        options: [
          {
            label: 'Solo en PRODUCTO',
            detail: 'LINEA_PEDIDO(…, id_producto FK) → precio en PRODUCTO',
            isCorrect: false,
            explanation:
              'Si sube el precio, los pedidos antiguos cambiarían de importe. El pedido debe conservar lo que se cobró ese día.',
          },
          {
            label: 'Copia el precio en LINEA_PEDIDO',
            detail: 'LINEA_PEDIDO(…, precio_unitario)',
            isCorrect: true,
            explanation:
              'La línea de pedido guarda el precio del momento de la compra. Es el histórico de lo cobrado, no un duplicado inútil.',
          },
        ],
      },
      {
        question: '¿Qué usas como clave primaria de PRODUCTO?',
        options: [
          {
            label: 'El nombre del producto',
            detail: 'PRODUCTO(nombre PK, …)',
            isCorrect: false,
            explanation:
              'Dos productos pueden llamarse casi igual y el nombre cambia con el marketing («Camiseta básica» → «Camiseta básica 2026»). Cambiar la PK rompe todas las FK.',
          },
          {
            label: 'Un id_producto numérico interno',
            detail: 'PRODUCTO(id_producto PK, nombre, …)',
            isCorrect: true,
            explanation:
              'La PK surrogate no cambia y el nombre queda como atributo libre.',
          },
        ],
      },
    ],
    finalTables: [
      { name: 'CATEGORIA', cols: ['id_categoria PK', 'nombre'] },
      { name: 'PRODUCTO', cols: ['id_producto PK', 'nombre', 'precio_actual'] },
      {
        name: 'PRODUCTO_CATEGORIA',
        cols: ['id_producto PK+FK', 'id_categoria PK+FK'],
      },
      {
        name: 'LINEA_PEDIDO',
        cols: ['id_linea PK', 'id_pedido FK', 'id_producto FK', 'cantidad', 'precio_unitario'],
      },
    ],
    successExplanation:
      'El N:M con su puente, el precio congelado en la línea del pedido y una PK que no cambia. Ahora los pedidos antiguos nunca mienten.',
    wrongExplanation:
      'Las categorías múltiples piden puente, el precio pagado se guarda en la línea del pedido y la PK no puede ser el nombre.',
  },
  {
    id: 'l6t08',
    project: 'ecommerce',
    scenario: 'E-commerce · Clientes',
    title: 'Clientes, direcciones y líneas de pedido',
    description:
      'Un cliente compra muchas veces y envía a sitios distintos. Decide las tablas que lo soportan.',
    decisions: [
      {
        question: 'Un cliente puede guardar dirección de facturación y de envío (o varias). ¿Dónde van?',
        options: [
          {
            label: 'Columnas direccion_facturacion y direccion_envio en CLIENTE',
            detail: 'CLIENTE(…, direccion_facturacion, direccion_envio)',
            isCorrect: false,
            explanation:
              'Te bloqueas en dos: si quiere una tercera dirección (trabajo, familia), no cabe. Y cada pedido antiguo no sabe a qué dirección fue.',
          },
          {
            label: 'Tabla DIRECCION con FK id_cliente',
            detail: 'DIRECCION(id_direccion PK, id_cliente FK, tipo, calle, ciudad)',
            isCorrect: true,
            explanation:
              'Un cliente puede tener N direcciones y cada pedido apunta a la que usó. CLIENTE 1:N DIRECCION.',
          },
        ],
      },
      {
        question: '¿El email del cliente como PK o un id_cliente con UNIQUE(email)?',
        options: [
          {
            label: 'id_cliente interno y email con UNIQUE',
            detail: 'CLIENTE(id_cliente PK, email UNIQUE)',
            isCorrect: true,
            explanation:
              'El email cambia (más de lo que crees). Con PK surrogate el cambio es un UPDATE sin tocar pedidos.',
          },
          {
            label: 'Email como PK',
            detail: 'CLIENTE(email PK, nombre)',
            isCorrect: false,
            explanation:
              'Cada pedido apunta al cliente a través de la PK. Si cambia el email, habría que reescribir todas las FK.',
          },
        ],
      },
      {
        question: 'Un pedido lleva varias líneas y cada línea es un producto con su cantidad. ¿Dónde va la FK?',
        options: [
          {
            label: 'Columna productos en PEDIDO con la lista separada por comas',
            detail: 'PEDIDO(…, productos = "12, 45")',
            isCorrect: false,
            explanation:
              'Un pedido no puede guardar cantidades, precios ni varias unidades por producto así. Rompe la 1FN y el N:M.',
          },
          {
            label: 'Tabla LINEA_PEDIDO con FK a PEDIDO y a PRODUCTO',
            detail: 'LINEA_PEDIDO(id_linea PK, id_pedido FK, id_producto FK, cantidad, precio_unitario)',
            isCorrect: true,
            explanation:
              'PEDIDO 1:N LINEA_PEDIDO y LINEA_PEDIDO N:1 PRODUCTO: la línea es el hecho que une los dos.',
          },
        ],
      },
    ],
    finalTables: [
      { name: 'CLIENTE', cols: ['id_cliente PK', 'nombre', 'email UNIQUE'] },
      { name: 'DIRECCION', cols: ['id_direccion PK', 'id_cliente FK', 'tipo', 'calle', 'ciudad'] },
      {
        name: 'PEDIDO',
        cols: ['id_pedido PK', 'id_cliente FK', 'id_direccion FK', 'fecha'],
      },
      {
        name: 'LINEA_PEDIDO',
        cols: ['id_linea PK', 'id_pedido FK', 'id_producto FK', 'cantidad', 'precio_unitario'],
      },
    ],
    successExplanation:
      'Direcciones en su tabla, PK estable y líneas de pedido como tabla propia: el modelo aguanta devoluciones, envíos múltiples y cambios de email.',
    wrongExplanation:
      'Si algo puede ser varios, no cabe en columnas fijas; la PK no debe cambiar; y un pedido con productos se modela con líneas.',
  },
  {
    id: 'l6t09',
    project: 'ecommerce',
    scenario: 'E-commerce · Streaming',
    title: 'Reproducciones, playlists y suscripciones',
    description:
      'La plataforma de vídeo quiere saber qué se escucha, en qué lista y desde qué plan. Decide.',
    decisions: [
      {
        question: '¿Cómo guardas que un usuario ha escuchado una canción?',
        options: [
          {
            label: 'Columna reproducciones en CANCION',
            detail: 'CANCION(…, reproducciones INT)',
            isCorrect: false,
            explanation:
              'Un contador global no te dice quién la escuchó, cuándo ni desde qué dispositivo. Y si dos usuarios empiezan a la vez, el contador se pisa.',
          },
          {
            label: 'Tabla REPRODUCCION con una fila por evento',
            detail: 'REPRODUCCION(id_reproduccion PK, id_usuario FK, id_cancion FK, fecha)',
            isCorrect: true,
            explanation:
              'Cada reproducción es un hecho. Con una fila por evento puedes hacer estadísticas por usuario, por día y por canción.',
          },
        ],
      },
      {
        question:
          'Una playlist tiene muchas canciones y una canción puede estar en varias playlists, en distinto orden. ¿Cómo lo modelas?',
        options: [
          {
            label: 'Tabla PLAYLIST_CANCION con posición',
            detail: 'PLAYLIST_CANCION(id_playlist PK+FK, id_cancion PK+FK, posicion)',
            isCorrect: true,
            explanation:
              'Es un N:M con un dato propio (la posición): va en la tabla puente, dentro de la PK compuesta.',
          },
          {
            label: 'Columna canciones en PLAYLIST con los ids separados por comas',
            detail: 'PLAYLIST(…, canciones = "4, 9, 2")',
            isCorrect: false,
            explanation:
              'Rompe la 1FN y no puedes guardar la posición ni ordenar sin trocear texto a mano.',
          },
        ],
      },
      {
        question: '¿Cómo guardas el plan de cada usuario: columna plan en USUARIO o tabla SUSCRIPCION?',
        options: [
          {
            label: 'Columna plan en USUARIO',
            detail: 'USUARIO(…, plan = "premium")',
            isCorrect: false,
            explanation:
              'Pierdes la historia: no sabes cuándo se suscribió, cuándo se dio de baja ni qué pagó. Y si quieres facturar un periodo cerrado, no hay datos.',
          },
          {
            label: 'Tabla SUSCRIPCION con fechas',
            detail: 'SUSCRIPCION(id_suscripcion PK, id_usuario FK, plan, inicio, fin)',
            isCorrect: true,
            explanation:
              'Un usuario tiene N suscripciones a lo largo del tiempo: cada una con sus fechas. USUARIO 1:N SUSCRIPCION.',
          },
        ],
      },
    ],
    finalTables: [
      { name: 'USUARIO', cols: ['id_usuario PK', 'nombre', 'email UNIQUE'] },
      { name: 'CANCION', cols: ['id_cancion PK', 'titulo', 'duracion'] },
      {
        name: 'REPRODUCCION',
        cols: ['id_reproduccion PK', 'id_usuario FK', 'id_cancion FK', 'fecha'],
      },
      { name: 'PLAYLIST', cols: ['id_playlist PK', 'nombre', 'id_usuario FK'] },
      {
        name: 'PLAYLIST_CANCION',
        cols: ['id_playlist PK+FK', 'id_cancion PK+FK', 'posicion'],
      },
      {
        name: 'SUSCRIPCION',
        cols: ['id_suscripcion PK', 'id_usuario FK', 'plan', 'inicio', 'fin'],
      },
    ],
    successExplanation:
      'Los hechos con fecha van en su tabla, el N:M con orden necesita puente y la suscripción guarda su historia. Ahora puedes facturar y analizar.',
    wrongExplanation:
      'Un contador no sustituye al histórico, las listas con orden van en tabla puente y los planes con fechas merecen su propia tabla.',
  },

  // ───────────────────────────── Educación ─────────────────────────────
  {
    id: 'l6t10',
    project: 'educacion',
    scenario: 'Educación · Matrículas',
    title: 'Alumnos, asignaturas y notas',
    description:
      'El instituto matricula a alumnos en asignaturas y pone notas. Decide dónde vive cada dato.',
    decisions: [
      {
        question:
          'Un alumno se matricula en varias asignaturas y una asignatura tiene varios alumnos. ¿Dónde va la nota?',
        options: [
          {
            label: 'En ALUMNO',
            detail: 'ALUMNO(…, nota)',
            isCorrect: false,
            explanation:
              'Un alumno tiene una nota por asignatura, no una sola. Guardarla en ALUMNO obliga a inventar columnas para cada asignatura.',
          },
          {
            label: 'En MATRICULA, que une alumno y asignatura',
            detail: 'MATRICULA(id_matricula PK, id_alumno FK, id_asignatura FK, nota)',
            isCorrect: true,
            explanation:
              'La nota es un dato del par alumno–asignatura: va en la tabla que resuelve el N:M.',
          },
        ],
      },
      {
        question:
          'Cada asignatura la imparte un solo profesor, pero un profesor tiene varias asignaturas. ¿FK o tabla puente?',
        options: [
          {
            label: 'FK id_profesor en ASIGNATURA',
            detail: 'ASIGNATURA(id_asignatura PK, nombre, id_profesor FK)',
            isCorrect: true,
            explanation:
              'Es un 1:N (Profesor → Asignatura): la FK vive en el lado N, es decir, en ASIGNATURA.',
          },
          {
            label: 'Tabla PROFESOR_ASIGNATURA',
            detail: 'PROFESOR_ASIGNATURA(id_profesor PK+FK, id_asignatura PK+FK)',
            isCorrect: false,
            explanation:
              'La tabla puente es solo para N:M. Aquí cada asignatura tiene un solo profesor; el puente permitiría varios y complicaría las consultas sin motivo.',
          },
        ],
      },
      {
        question: '¿Qué usas como clave primaria de ALUMNO?',
        options: [
          {
            label: 'El email del alumno',
            detail: 'ALUMNO(email PK, nombre)',
            isCorrect: false,
            explanation:
              'El email del instituto cambia de curso y a veces se escribe mal. Si es PK, cada cambio obliga a actualizar todas las matrículas.',
          },
          {
            label: 'Un id_alumno interno',
            detail: 'ALUMNO(id_alumno PK, nombre, email UNIQUE)',
            isCorrect: true,
            explanation:
              'El id interno no cambia nunca. El email queda con UNIQUE para que no se repita.',
          },
        ],
      },
    ],
    finalTables: [
      { name: 'PROFESOR', cols: ['id_profesor PK', 'nombre'] },
      { name: 'ALUMNO', cols: ['id_alumno PK', 'nombre', 'email UNIQUE'] },
      {
        name: 'ASIGNATURA',
        cols: ['id_asignatura PK', 'nombre', 'id_profesor FK'],
      },
      {
        name: 'MATRICULA',
        cols: ['id_matricula PK', 'id_alumno FK', 'id_asignatura FK', 'nota'],
      },
    ],
    successExplanation:
      'La nota en la matrícula, la FK en el lado N y una PK que no cambia. Con esto ya puedes sacar el expediente de cualquier alumno.',
    wrongExplanation:
      'La nota depende del par alumno–asignatura, el puente solo se usa en N:M y la PK no debe ser un dato que cambia.',
  },
  {
    id: 'l6t11',
    project: 'educacion',
    scenario: 'Educación · Horarios',
    title: 'Horarios y aulas',
    description:
      'El jefe de estudios quiere montar el horario semanal sin dos clases en la misma aula a la vez. Decide.',
    decisions: [
      {
        question: '¿Cómo guardas cuándo se imparte cada asignatura?',
        options: [
          {
            label: 'Columna horario de texto en ASIGNATURA',
            detail: 'ASIGNATURA(…, horario = "lunes 9:00")',
            isCorrect: false,
            explanation:
              'Una asignatura tiene varias clases por semana y el texto libre no permite comprobar choques de aula ni filtrar por día u hora.',
          },
          {
            label: 'Tabla HORARIO con día y horas',
            detail: 'HORARIO(id_horario PK, id_asignatura FK, id_aula FK, dia, hora_inicio, hora_fin)',
            isCorrect: true,
            explanation:
              'Cada clase es una fila con su día y su franja. ASIGNATURA 1:N HORARIO y AULA 1:N HORARIO.',
          },
        ],
      },
      {
        question: '¿Aula como texto libre en HORARIO o como tabla AULA?',
        options: [
          {
            label: 'Texto libre en HORARIO',
            detail: 'HORARIO(…, aula = "Aula 2")',
            isCorrect: false,
            explanation:
              '«Aula 2», «aula 2», «2ª planta»: cada uno escribe lo suyo y no puedes saber la capacidad ni listar las clases de un aula.',
          },
          {
            label: 'Tabla AULA con FK en HORARIO',
            detail: 'AULA(id_aula PK, nombre, capacidad) · HORARIO(…, id_aula FK)',
            isCorrect: true,
            explanation:
              'El aula es una entidad con sus datos (capacidad, piso). El horario la referencia con la FK.',
          },
        ],
      },
      {
        question: '¿Puede haber dos clases en la misma aula a la misma hora?',
        options: [
          {
            label: 'Sí, y el diseño debe impedirlo',
            detail: 'UNIQUE(id_aula, dia, hora_inicio)',
            isCorrect: true,
            explanation:
              'La BD no debe permitir datos imposibles: una restricción UNIQUE sobre aula, día y hora de inicio impide el choque.',
          },
          {
            label: 'No hace falta: lo vigila el jefe de estudios',
            detail: 'Sin restricción en HORARIO',
            isCorrect: false,
            explanation:
              'Si la regla solo existe en la cabeza de una persona, antes o después se cuela un choque. Las reglas importantes se ponen en la BD.',
          },
        ],
      },
    ],
    finalTables: [
      { name: 'ASIGNATURA', cols: ['id_asignatura PK', 'nombre', 'id_profesor FK'] },
      { name: 'AULA', cols: ['id_aula PK', 'nombre', 'capacidad'] },
      {
        name: 'HORARIO',
        cols: [
          'id_horario PK',
          'id_asignatura FK',
          'id_aula FK',
          'dia',
          'hora_inicio',
          'hora_fin',
          'UNIQUE(id_aula, dia, hora_inicio)',
        ],
      },
    ],
    successExplanation:
      'Cada clase es una fila, el aula es una entidad y la restricción UNIQUE impide choques. Un horario que no se puede romper.',
    wrongExplanation:
      'Los textos con varios datos no se pueden comprobar, los catálogos van a su tabla y las reglas importantes se protegen con restricciones.',
  },
  {
    id: 'l6t12',
    project: 'educacion',
    scenario: 'Educación · Expediente',
    title: 'Medias, asistencia y tutor',
    description:
      'Para cerrar el expediente: medias, faltas de asistencia y contacto de la familia. Decide las tablas.',
    decisions: [
      {
        question: '¿Guardas la nota media del alumno en ALUMNO?',
        options: [
          {
            label: 'Sí, columna media en ALUMNO',
            detail: 'ALUMNO(…, media DECIMAL)',
            isCorrect: false,
            explanation:
              'La media sale de las notas de MATRICULA. Si la guardas, cuando cambie una nota tendrás que recalcularla a mano o quedará mal.',
          },
          {
            label: 'No: se calcula con una consulta sobre MATRICULA',
            detail: 'SELECT AVG(nota) FROM MATRICULA WHERE id_alumno = …',
            isCorrect: true,
            explanation:
              'Un dato que se deduce de otros no se almacena: así nunca se desincroniza.',
          },
        ],
      },
      {
        question: '¿Cómo pasas lista: contador de faltas o tabla de asistencia?',
        options: [
          {
            label: 'Columna faltas en MATRICULA',
            detail: 'MATRICULA(…, faltas INT)',
            isCorrect: false,
            explanation:
              'Con un contador no sabes qué día faltó ni puedes justificar una falta concreta.',
          },
          {
            label: 'Tabla ASISTENCIA por día y clase',
            detail: 'ASISTENCIA(id_asignatura PK+FK, id_alumno PK+FK, fecha PK, asistio BOOLEAN)',
            isCorrect: true,
            explanation:
              'Cada día de clase es un hecho. Con PK compuesta (asignatura, alumno, fecha) no se puede pasar lista dos veces del mismo día.',
          },
        ],
      },
      {
        question: 'El centro guarda el teléfono de la familia de cada alumno. ¿Dónde va?',
        options: [
          {
            label: 'En una columna de ASISTENCIA',
            detail: 'ASISTENCIA(…, telefono_tutor)',
            isCorrect: false,
            explanation:
              'Se repetiría en cada día de clase. Si la familia cambia de teléfono, quedarían mezclados el antiguo y el nuevo.',
          },
          {
            label: 'En una tabla TUTOR con FK en ALUMNO',
            detail: 'TUTOR(id_tutor PK, nombre, telefono) · ALUMNO(…, id_tutor FK)',
            isCorrect: true,
            explanation:
              'El tutor legal es una entidad propia: se guarda una vez y cada alumno lo referencia. Un tutor puede tener varios hijos en el centro.',
          },
        ],
      },
    ],
    finalTables: [
      {
        name: 'ALUMNO',
        cols: ['id_alumno PK', 'nombre', 'email UNIQUE', 'id_tutor FK'],
      },
      { name: 'TUTOR', cols: ['id_tutor PK', 'nombre', 'telefono'] },
      { name: 'MATRICULA', cols: ['id_matricula PK', 'id_alumno FK', 'id_asignatura FK', 'nota'] },
      {
        name: 'ASISTENCIA',
        cols: ['id_asignatura PK+FK', 'id_alumno PK+FK', 'fecha PK', 'asistio'],
      },
    ],
    successExplanation:
      'La media calculada, la asistencia como hechos con fecha y el tutor en su ficha. Expediente cerrado y sin datos duplicados.',
    wrongExplanation:
      'Lo que se deduce no se guarda, el contador pierde el detalle y los datos de la familia van a su propia tabla.',
  },
];
