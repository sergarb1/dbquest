import type { EntityChallenge } from '../types/dbquest';

/**
 * Nivel 1 — ¿Entidad, Atributo o Ruido?
 * 18 retos repartidos entre RR. HH. (6), Salud (6) y E-commerce & Streaming (6).
 */
export const level1Challenges: EntityChallenge[] = [
  {
    id: 'l1e01',
    project: 'ecommerce',
    scenario: 'Librería online "LetraViva"',
    sentence: 'La librería online LetraViva vende novelas a 4.300 lectores registrados.',
    tokens: [
      {
        text: 'La librería online LetraViva',
        role: 'entidad',
        explanation:
          'Es la tienda de la que cuelga el catálogo, con su dirección fiscal y su moneda: entidad TIENDA. El objeto del mundo real del que guardamos datos.',
      },
      {
        text: 'vende',
        role: 'ruido',
        explanation:
          'Es un verbo: describe una acción entre entidades. En un modelo de datos no se guarda, se convierte en una relación.',
      },
      {
        text: 'novelas',
        role: 'entidad',
        explanation:
          'Cada novela tiene ISBN, título, autor y precio: entidad LIBRO con ficha propia.',
      },
      {
        text: 'a 4.300 lectores',
        role: 'atributo',
        explanation:
          'Es un dato de actividad: el número de lectores. Se guarda como atributo o se calcula contando la tabla CLIENTES.',
      },
      {
        text: 'registrados',
        role: 'ruido',
        explanation:
          'Es un adjetivo de relleno que no aporta un dato nuevo: el hecho de estar en la tabla ya implica estar registrado.',
      },
    ],
  },
  {
    id: 'l1e02',
    project: 'salud',
    scenario: 'Clínica veterinaria',
    sentence: 'El veterinario Ana Ruiz atiende a la perra Nala, de raza border collie, cada 6 meses.',
    tokens: [
      {
        text: 'El veterinario Ana Ruiz',
        role: 'entidad',
        explanation:
          'Es una persona del sistema con ficha propia (número colegiado, especialidad): entidad VETERINARIO.',
      },
      {
        text: 'atiende',
        role: 'ruido',
        explanation:
          'Verbo de acción: se modela como relación CONSULTA entre veterinario y mascota, no como dato.',
      },
      {
        text: 'la perra Nala',
        role: 'entidad',
        explanation:
          'Es un animal con ficha propia (chip, peso, dueño): entidad MASCOTA.',
      },
      {
        text: 'raza border collie',
        role: 'atributo',
        explanation:
          'Es una característica descriptiva de la mascota: columna RAZA dentro de la tabla MASCOTA.',
      },
      {
        text: 'cada 6 meses',
        role: 'atributo',
        explanation:
          'Es un dato de la pauta de revisión: se guarda como INTERVALO en el plan de vacunación o en la próxima cita.',
      },
    ],
  },
  {
    id: 'l1e03',
    project: 'ecommerce',
    scenario: 'Tienda online de electrónica',
    sentence: 'Los pedidos se envían en 24-48 h y el precio final incluye el 21% de IVA.',
    tokens: [
      {
        text: 'pedidos',
        role: 'entidad',
        explanation:
          'Los pedidos son objetos con identidad (número de pedido, fecha, estado): entidad PEDIDO.',
      },
      {
        text: 'se envían',
        role: 'ruido',
        explanation:
          'Verbo pasivo: modela el proceso de envío. Podría dar lugar a una entidad ENVIO si necesitamos guardar transportista y seguimiento.',
      },
      {
        text: '24-48 h',
        role: 'atributo',
        explanation:
          'Es un dato prometido de plazo de entrega: se guarda como PLAZO_ESTIMADO en la tabla ENVIO o configuración de tienda.',
      },
      {
        text: 'precio final',
        role: 'atributo',
        explanation:
          'Columna clásica: PRECIO_FINAL del producto o del precio aplicado en la línea de pedido.',
      },
      {
        text: 'el 21% de IVA',
        role: 'atributo',
        explanation:
          'Es un porcentaje fiscal que se almacena (por ejemplo, columna IVA de la tabla PRODUCTO) para calcular el total.',
      },
    ],
  },
  {
    id: 'l1e04',
    project: 'rrhh',
    scenario: 'Departamento de RR. HH.',
    sentence:
      'La empleada Marta, del departamento Ventas, cobra 28.000 € y tiene 15 días de vacaciones pendientes.',
    tokens: [
      {
        text: 'La empleada Marta',
        role: 'entidad',
        explanation:
          'Es una persona con ficha propia en la empresa (NSS, puesto, contrato): entidad EMPLEADO.',
      },
      {
        text: 'del departamento Ventas',
        role: 'atributo',
        explanation:
          'Indica a qué área pertenece: columna o FK id_departamento dentro de la tabla EMPLEADO.',
      },
      {
        text: 'cobra',
        role: 'ruido',
        explanation:
          'Verbo: la acción de pagar es un proceso. El dato que se guarda es el importe, no el verbo.',
      },
      {
        text: '28.000 €',
        role: 'atributo',
        explanation:
          'Es el salario: columna SALARIO_ANUAL de la tabla EMPLEADO (o de NOMINA).',
      },
      {
        text: '15 días de vacaciones pendientes',
        role: 'atributo',
        explanation:
          'Es un saldo de ausencias: columna DIAS_PENDIENTES en la tabla VACACIONES o en EMPLEADO.',
      },
    ],
  },
  {
    id: 'l1e05',
    project: 'ecommerce',
    scenario: 'App de delivery "A la Puerta"',
    sentence: 'El repartidor Luis anota los platos del menú del día en la comanda del pedido 7.',
    tokens: [
      {
        text: 'El repartidor Luis',
        role: 'entidad',
        explanation:
          'Persona empleada con ficha propia: entidad REPARTIDOR (o EMPLEADO), con su zona y vehículo.',
      },
      {
        text: 'anota',
        role: 'ruido',
        explanation:
          'Verbo de acción: es el registro de una operación, no un dato que se guarde como columna.',
      },
      {
        text: 'platos del menú del día',
        role: 'entidad',
        explanation:
          'Son productos gastronómicos con ficha (nombre, precio, alérgenos): entidad PLATO o PRODUCTO.',
      },
      {
        text: 'la comanda',
        role: 'entidad',
        explanation:
          'El ticket del pedido tiene número, hora y estado: entidad COMANDA con sus líneas.',
      },
      {
        text: 'el pedido 7',
        role: 'atributo',
        explanation:
          'Es un dato que se guarda en la comanda: columna ID_PEDIDO identifica a qué pedido pertenece.',
      },
    ],
  },
  {
    id: 'l1e06',
    project: 'ecommerce',
    scenario: 'Streaming "Streamia"',
    sentence: 'La serie Nebulosa, con 5 temporadas, se estrenó en el catálogo de Streamia el 12 de mayo.',
    tokens: [
      {
        text: 'La serie Nebulosa',
        role: 'entidad',
        explanation:
          'La serie tiene título, año y sinopsis: entidad TITULO (tipo SERIE) dentro del catálogo.',
      },
      {
        text: '5 temporadas',
        role: 'atributo',
        explanation:
          'Dato de la serie: columna TEMPORADAS de la tabla TITULO.',
      },
      {
        text: 'se estrenó',
        role: 'ruido',
        explanation:
          'Verbo: el estreno es un evento. Si guardas la fecha, la guardas como columna, no como acción.',
      },
      {
        text: 'el catálogo de Streamia',
        role: 'entidad',
        explanation:
          'El catálogo es el conjunto de títulos disponibles: se modela como tabla CATALOGO o como relación de disponibilidad.',
      },
      {
        text: 'el 12 de mayo',
        role: 'atributo',
        explanation:
          'Fecha concreta: columna FECHA_ESTRENO dentro de TITULO.',
      },
    ],
  },
  {
    id: 'l1e07',
    project: 'rrhh',
    scenario: 'Formación interna de RR. HH.',
    sentence:
      'El instructor Pau imparte el curso de prevención de riesgos a 12 empleados los viernes.',
    tokens: [
      {
        text: 'El instructor Pau',
        role: 'entidad',
        explanation:
          'Persona que forma, con ficha propia (o es un empleado con rol de formador): entidad FORMADOR o EMPLEADO.',
      },
      {
        text: 'el curso de prevención de riesgos',
        role: 'entidad',
        explanation:
          'Es una formación con código, horas y certificado: entidad CURSO.',
      },
      {
        text: 'imparte',
        role: 'ruido',
        explanation:
          'Es un verbo de acción: la relación entre formador y curso se modela como tabla o relación, no como columna.',
      },
      {
        text: 'a 12 empleados',
        role: 'atributo',
        explanation:
          'Es el aforo o el número real de asistentes: columna AFORO/INSCRITOS en la edición del curso.',
      },
      {
        text: 'los viernes',
        role: 'atributo',
        explanation:
          'Dato del horario: columna DIA de la tabla HORARIO_CURSO.',
      },
    ],
  },
  {
    id: 'l1e08',
    project: 'rrhh',
    scenario: 'Portal de selección de RR. HH.',
    sentence:
      'La candidata Nuria presentó su currículum para el puesto de Desarrollador y superó la primera entrevista.',
    tokens: [
      {
        text: 'La candidata Nuria',
        role: 'entidad',
        explanation:
          'Persona que se postula a una vacante, con ficha propia: entidad CANDIDATO.',
      },
      {
        text: 'presentó',
        role: 'ruido',
        explanation:
          'Verbo: la acción de postularse es un evento. Lo que se guarda es la fila de la candidatura, no el verbo.',
      },
      {
        text: 'su currículum',
        role: 'atributo',
        explanation:
          'Es un dato adjunto del candidato: columna CV_URL o un fichero en la tabla CANDIDATO.',
      },
      {
        text: 'el puesto de Desarrollador',
        role: 'entidad',
        explanation:
          'Es una vacante con requisitos y presupuesto propia: entidad PUESTO.',
      },
      {
        text: 'la primera entrevista',
        role: 'atributo',
        explanation:
          'Describe el estado o la fase de la candidatura: columna ESTADO/FASE de la tabla CANDIDATURA.',
      },
    ],
  },
  {
    id: 'l1e09',
    project: 'rrhh',
    scenario: 'Alta de equipos de RR. HH.',
    sentence:
      'El portátil XPS-13 de la nueva desarrolladora entra hoy en el inventario con el cargador USB-C.',
    tokens: [
      {
        text: 'El portátil XPS-13',
        role: 'entidad',
        explanation:
          'Cada equipo tiene número de serie y estado: entidad EQUIPO con ficha propia de inventario.',
      },
      {
        text: 'hoy',
        role: 'atributo',
        explanation:
          'Fecha de entrega: columna FECHA_ENTREGA en la tabla ASIGNACION_EQUIPO.',
      },
      {
        text: 'entra',
        role: 'ruido',
        explanation:
          'Verbo de acción: la entrega es una fila en ASIGNACION_EQUIPO, no una columna.',
      },
      {
        text: 'el cargador USB-C',
        role: 'atributo',
        explanation:
          'Es un accesorio asociado al equipo: columna ACCESORIOS o una fila en la tabla ACCESORIO.',
      },
      {
        text: 'nueva',
        role: 'ruido',
        explanation:
          'Describe la antigüedad de la persona, no un dato del modelo técnico: se deriva de la fecha de alta.',
      },
    ],
  },
  {
    id: 'l1e10',
    project: 'ecommerce',
    scenario: 'Alquiler online "RentGo"',
    sentence: 'RentGo alquila bicicletas eléctricas por horas a turistas con depósito de 50 €.',
    tokens: [
      {
        text: 'RentGo',
        role: 'ruido',
        explanation:
          'Es el nombre de la empresa: configuración general, no un dato fila a fila de una tabla de alquileres.',
      },
      {
        text: 'bicicletas eléctricas',
        role: 'entidad',
        explanation:
          'Cada bici tiene número de bastidor y estado: entidad BICICLETA.',
      },
      {
        text: 'por horas',
        role: 'atributo',
        explanation:
          'Unidad de tarifa: columna UNIDAD_TARIFA o TARIFA_HORA en la tabla TARIFA.',
      },
      {
        text: 'turistas',
        role: 'entidad',
        explanation:
          'Son los clientes del alquiler, con contacto propio: entidad CLIENTE.',
      },
      {
        text: 'depósito de 50 €',
        role: 'atributo',
        explanation:
          'Importe que se cobra y devuelve: columna DEPOSITO en la tabla ALQUILER.',
      },
    ],
  },
  {
    id: 'l1e11',
    project: 'rrhh',
    scenario: 'Cierre de nóminas de RR. HH.',
    sentence:
      'La nómina de octubre de Marta está pendiente de firma y suma 2.480 € brutos con el plus de transporte.',
    tokens: [
      {
        text: 'La nómina de octubre de Marta',
        role: 'entidad',
        explanation:
          'Cada nómina mensual tiene número, periodo e importes: entidad NOMINA con identidad propia.',
      },
      {
        text: 'está pendiente de firma',
        role: 'atributo',
        explanation:
          'Es el estado del documento: columna ESTADO de la tabla NOMINA, con valores como Pendiente o Pagada.',
      },
      {
        text: 'suma',
        role: 'ruido',
        explanation:
          'Verbo de cálculo: el total no se guarda como acción, se calcula sumando las líneas de la nómina.',
      },
      {
        text: '2.480 € brutos',
        role: 'atributo',
        explanation:
          'Importe total: columna BRUTO en NOMINA. No lo confundas con el neto, que va en su propia columna.',
      },
      {
        text: 'el plus de transporte',
        role: 'entidad',
        explanation:
          'Cada concepto retributivo (plus, IRPF, salario base) tiene su importe y su tipo: se modela como CONCEPTO y sus filas en LINEA_NOMINA.',
      },
    ],
  },
  {
    id: 'l1e12',
    project: 'rrhh',
    scenario: 'Selección de personal',
    sentence:
      'El responsable de selección Erik programa la entrevista técnica de la candidata Nuria el jueves a las 10:00.',
    tokens: [
      {
        text: 'El responsable de selección Erik',
        role: 'entidad',
        explanation:
          'Es un empleado con ficha propia y rol de entrevistador: entidad EMPLEADO.',
      },
      {
        text: 'programa',
        role: 'ruido',
        explanation:
          'Verbo: la acción de agendar se guarda como fila de ENTREVISTA con fecha y hora, no como columna.',
      },
      {
        text: 'la entrevista técnica',
        role: 'entidad',
        explanation:
          'Cada entrevista es un evento con fecha, entrevistador y resultado: entidad ENTREVISTA.',
      },
      {
        text: 'la candidata Nuria',
        role: 'entidad',
        explanation:
          'La persona que se postula tiene ficha propia (CV, teléfono, estado): entidad CANDIDATO.',
      },
      {
        text: 'el jueves a las 10:00',
        role: 'atributo',
        explanation:
          'Fecha y hora de la cita: columnas FECHA y HORA de la tabla ENTREVISTA.',
      },
    ],
  },
  {
    id: 'l1e13',
    project: 'salud',
    scenario: 'Urgencias del hospital',
    sentence:
      'El paciente Javier acude a urgencias con fiebre de 38,5 grados y dolor abdominal.',
    tokens: [
      {
        text: 'El paciente Javier',
        role: 'entidad',
        explanation:
          'Toda persona atendida tiene ficha clínica con número de historia: entidad PACIENTE.',
      },
      {
        text: 'acude',
        role: 'ruido',
        explanation:
          'Verbo de movimiento: lo que queda registrado es el episodio de urgencias con su fecha, no el verbo.',
      },
      {
        text: 'urgencias',
        role: 'entidad',
        explanation:
          'Es un servicio del hospital con ubicación y responsables: entidad SERVICIO o EPISODIO_URGENCIAS.',
      },
      {
        text: 'fiebre de 38,5 grados',
        role: 'atributo',
        explanation:
          'Es un signo vital medido: columna TEMPERATURA en la tabla CONSTANTE_VITAL o en la consulta.',
      },
      {
        text: 'dolor abdominal',
        role: 'atributo',
        explanation:
          'Es un síntoma descrito en el episodio: columna MOTIVO o SINTOMAS de la tabla CONSULTA.',
      },
    ],
  },
  {
    id: 'l1e14',
    project: 'salud',
    scenario: 'Consulta de atención primaria',
    sentence:
      'La doctora Elena receta amoxicilina 500 mg cada 8 horas durante 7 días al paciente Javier.',
    tokens: [
      {
        text: 'La doctora Elena',
        role: 'entidad',
        explanation:
          'Profesional sanitario con número de colegiado y especialidad: entidad MEDICO.',
      },
      {
        text: 'receta',
        role: 'ruido',
        explanation:
          'Verbo de acción: la prescripción se guarda como fila de RECETA con fecha y dosis, no como columna.',
      },
      {
        text: 'amoxicilina 500 mg',
        role: 'entidad',
        explanation:
          'Cada medicamento y presentación tiene ficha propia (principio activo, formato): entidad MEDICAMENTO.',
      },
      {
        text: 'cada 8 horas',
        role: 'atributo',
        explanation:
          'Es la pauta posológica: columna FRECUENCIA de la tabla RECETA.',
      },
      {
        text: '7 días',
        role: 'atributo',
        explanation:
          'Es la duración del tratamiento: columna DURACION_DIAS en RECETA.',
      },
    ],
  },
  {
    id: 'l1e15',
    project: 'salud',
    scenario: 'Hospital "San Lucas"',
    sentence:
      'El hospital San Lucas reparte sus 340 camas entre 12 plantas y 24 especialidades.',
    tokens: [
      {
        text: 'El hospital San Lucas',
        role: 'entidad',
        explanation:
          'El hospital tiene nombre, dirección y código de centro: entidad HOSPITAL.',
      },
      {
        text: '340 camas',
        role: 'atributo',
        explanation:
          'Es el número de camas del centro: columna NUM_CAMAS de HOSPITAL, o un recuento de la tabla CAMA.',
      },
      {
        text: 'reparte',
        role: 'ruido',
        explanation:
          'Verbo de organización interna: la ubicación real se guarda como FK de planta en cada cama.',
      },
      {
        text: '12 plantas',
        role: 'entidad',
        explanation:
          'Cada planta es un espacio con número y hospital: entidad PLANTA, porque cada una se referencia por separado.',
      },
      {
        text: '24 especialidades',
        role: 'entidad',
        explanation:
          'Cada especialidad (cardiología, pediatría...) tiene código y jefe de servicio: entidad ESPECIALIDAD.',
      },
    ],
  },
  {
    id: 'l1e16',
    project: 'salud',
    scenario: 'Historial clínico electrónico',
    sentence:
      'La paciente Rosa tiene una alergia a la penicilina anotada en su historial desde 2019.',
    tokens: [
      {
        text: 'La paciente Rosa',
        role: 'entidad',
        explanation:
          'Persona atendida con número de historia y datos de contacto: entidad PACIENTE.',
      },
      {
        text: 'tiene',
        role: 'ruido',
        explanation:
          'Verbo de posesión: la alergia no se guarda como acción, sino como una fila con su sustancia y gravedad.',
      },
      {
        text: 'una alergia a la penicilina',
        role: 'atributo',
        explanation:
          'Dato clínico del paciente: columna SUSTANCIA en la tabla ALERGIA (o ALERGIAS en formato de texto si solo es una nota).',
      },
      {
        text: 'su historial',
        role: 'entidad',
        explanation:
          'El historial clínico agrupa todos los episodios de una persona: entidad HISTORIAL, enlazada 1:1 con PACIENTE.',
      },
      {
        text: 'desde 2019',
        role: 'atributo',
        explanation:
          'Fecha de detección de la alergia: columna FECHA_DETECCION en ALERGIA.',
      },
    ],
  },
  {
    id: 'l1e17',
    project: 'salud',
    scenario: 'Laboratorio de análisis',
    sentence:
      'La analítica de sangre del paciente incluye hemograma y glucosa con sus valores de referencia.',
    tokens: [
      {
        text: 'La analítica de sangre',
        role: 'entidad',
        explanation:
          'Cada analítica es un evento con fecha, laboratorio y resultados: entidad ANALITICA.',
      },
      {
        text: 'del paciente',
        role: 'atributo',
        explanation:
          'El vínculo con la persona se guarda como FK id_paciente en ANALITICA: la analítica pertenece a un paciente.',
      },
      {
        text: 'incluye',
        role: 'ruido',
        explanation:
          'Verbo de composición: las pruebas realizadas son filas de RESULTADO_ANALITICA, no un verbo.',
      },
      {
        text: 'el hemograma',
        role: 'entidad',
        explanation:
          'Cada prueba (hemograma, glucosa) tiene unidad y rango normal: entidad PRUEBA.',
      },
      {
        text: 'sus valores de referencia',
        role: 'atributo',
        explanation:
          'Los rangos normales son datos de la prueba: columnas VALOR_MIN y VALOR_MAX en PRUEBA.',
      },
    ],
  },
  {
    id: 'l1e18',
    project: 'ecommerce',
    scenario: 'Reseñas de la tienda online',
    sentence:
      'El cliente Marc valora con 4 estrellas el pedido de auriculares que llegó en 48 horas.',
    tokens: [
      {
        text: 'El cliente Marc',
        role: 'entidad',
        explanation:
          'Comprador con ficha propia (email, dirección, historial): entidad CLIENTE.',
      },
      {
        text: 'valora',
        role: 'ruido',
        explanation:
          'Verbo de acción: la valoración se guarda como fila de RESENA con su puntuación y comentario.',
      },
      {
        text: '4 estrellas',
        role: 'atributo',
        explanation:
          'Puntuación numérica de la reseña: columna PUNTUACION de la tabla RESENA.',
      },
      {
        text: 'el pedido de auriculares',
        role: 'entidad',
        explanation:
          'El pedido tiene número, fecha y estado: entidad PEDIDO, y sus productos van en LINEA_PEDIDO.',
      },
      {
        text: 'en 48 horas',
        role: 'atributo',
        explanation:
          'Plazo real de entrega: columna FECHA_ENTREGA o DIAS_ENTREGA en la tabla ENVIO.',
      },
    ],
  },
];
