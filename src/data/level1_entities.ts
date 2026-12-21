import type { EntityChallenge } from '../types/dbquest';

/**
 * Nivel 1 — ¿Entidad, Atributo o Ruido?
 * 10 retos con escenarios reales y cotidianos.
 */
export const level1Challenges: EntityChallenge[] = [
  {
    id: 'l1e01',
    scenario: 'Biblioteca municipal',
    sentence: 'La Biblioteca Municipal "Cervantes" presta libros a 4.300 socios registrados.',
    tokens: [
      {
        text: 'La Biblioteca Municipal "Cervantes"',
        role: 'entidad',
        explanation:
          'Es un objeto del mundo real del que queremos guardar datos: tiene identidad propia y se le pueden añadir atributos.',
      },
      {
        text: 'presta',
        role: 'ruido',
        explanation:
          'Es un verbo: describe una acción entre entidades. En un modelo de datos no se guarda, se convierte en una relación.',
      },
      {
        text: 'libros',
        role: 'entidad',
        explanation:
          'Los libros son objetos independientes con su propia ficha (ISBN, título, autor): otra entidad del sistema.',
      },
      {
        text: 'a 4.300 socios',
        role: 'atributo',
        explanation:
          'Es un dato descriptivo de la actividad: el número de socios. Se guarda como atributo o se calcula contando la tabla SOCIOS.',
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
    scenario: 'Restaurante "La Tahona"',
    sentence: 'El camarero Luis anota los platos del menú del día en la comanda de la mesa 7.',
    tokens: [
      {
        text: 'El camarero Luis',
        role: 'entidad',
        explanation:
          'Persona empleada con ficha propia: entidad EMPLEADO (o CAMARERO).',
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
          'El ticket de la mesa tiene número, hora y estado: entidad COMANDA con sus líneas.',
      },
      {
        text: 'la mesa 7',
        role: 'atributo',
        explanation:
          'Es un dato que se guarda en la comanda: columna MESA_NUMERO identifica dónde se sirvió.',
      },
    ],
  },
  {
    id: 'l1e06',
    scenario: 'Torneo eSports "Pixel Cup"',
    sentence: 'El equipo Neon Vipers, con 5 titulares, jugó la final del Pixel Cup el 12 de mayo.',
    tokens: [
      {
        text: 'El equipo Neon Vipers',
        role: 'entidad',
        explanation:
          'El equipo tiene nombre, logo y plantilla: entidad EQUIPO.',
      },
      {
        text: '5 titulares',
        role: 'atributo',
        explanation:
          'Dato del equipo (o derivado del número de jugadores titulares): columna o dato calculado sobre la plantilla.',
      },
      {
        text: 'jugó',
        role: 'ruido',
        explanation:
          'Verbo: la acción se modela como relación PARTICIPACIÓN o como fila en la tabla PARTIDA.',
      },
      {
        text: 'la final',
        role: 'entidad',
        explanation:
          'La partida de la final es un evento con fecha, resultado y ronda: entidad PARTIDA.',
      },
      {
        text: 'el 12 de mayo',
        role: 'atributo',
        explanation:
          'Fecha concreta: columna FECHA dentro de PARTIDA o TORNEO.',
      },
    ],
  },
  {
    id: 'l1e07',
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
    scenario: 'Taller mecánico "Ruedas & Motor"',
    sentence: 'El coche matrícula 4521 LKM entra hoy para cambiar las pastillas de freno delanteras.',
    tokens: [
      {
        text: 'El coche matrícula 4521 LKM',
        role: 'entidad',
        explanation:
          'Es un vehículo con ficha propia (marca, modelo, dueño): entidad VEHICULO.',
      },
      {
        text: 'hoy',
        role: 'atributo',
        explanation:
          'Fecha de la visita: columna FECHA_ENTREGA o FECHA_CITA en la tabla ORDEN_TRABAJO.',
      },
      {
        text: 'cambiar',
        role: 'ruido',
        explanation:
          'Verbo de acción: la reparación es una fila en ORDEN_TRABAJO, no una columna.',
      },
      {
        text: 'las pastillas de freno delanteras',
        role: 'entidad',
        explanation:
          'Es una pieza de recambio con referencia y stock propio: entidad PIEZA o REPUESTO.',
      },
      {
        text: 'delanteras',
        role: 'atributo',
        explanation:
          'Describe la posición de la pieza: columna POSICION en la línea de la reparación.',
      },
    ],
  },
  {
    id: 'l1e10',
    scenario: 'Alquiler de bicis "BiciRueda"',
    sentence: 'BiciRueda alquila bicicletas eléctricas por horas a turistas con depósito de 50 €.',
    tokens: [
      {
        text: 'BiciRueda',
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
];
