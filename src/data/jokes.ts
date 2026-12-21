/**
 * Frases de humor (tono gamberrí apto para clase) para aciertos y fallos.
 * La explicación técnica SIEMPRE va aparte y seria: el chiste es solo el titular.
 * Selección determinista por id de reto para que no parpadee al reintentar.
 */

export const successPhrases: string[] = [
  '¡Acierto! Más limpio que un DELETE con WHERE bien escrito. 💚',
  '¡INSERT directo al corazón de la tabla! +10 ⭐ y tu BD te manda un beso. 😘',
  'PK detectada. Las filas duermen tranquilas esta noche. 😴',
  '¡Correcto! Hasta el optimizador de consultas te ha aplaudido. 👏',
  '¡BRUTAL! Esto ha sido más preciso que un JOIN por la clave correcta. 🎯',
  '¡Vaya acierto! Tu esquema acaba de subir de nivel como en un RPG. 🧙',
  '¡Es correcto! Ni un NULL de más, ni un duplicado a la vista. 🕵️',
  '¡BOOM! Resuelto más rápido que un DROP DATABASE en producción... ¡sin hacerlo, eh! 💣',
  '¡Perfecto! Esto habría pasado la revisión del DBA a la primera. 🧔',
  '¡Sí señor! Relación, clave y tabla donde tocaba: impecable. ✨',
];

export const failurePhrases: string[] = [
  'Vaya... esto habría roto la BD más rápido que un café sobre el teclado. ☕💀',
  'Ups. Tu diseño acaba de mirarte con desprecio desde el diagrama. 😬',
  'Eso no es una clave primaria, es un intento. 🫠',
  'Tu BD llora en 1FN con eso que acabas de hacer. 😭',
  '¡Menudo lío! Esto se arregla con una transacción y mucha fe. 🧯',
  'Error clásico: esto ya le ha pasado a medio mundo... y la otra mitad lo va a hacer. 🌍',
  'La 2FN no llora, pero este diseño sí. 🥲',
  'Tu servidor de producción acaba de cruzar los brazos. 🙅',
  'Ni un FOR... perdón, ni un FOREIGN KEY a la vista. 🚩',
  'Esto habría sido un DESASTRE con mayúsculas. Menos mal que es un juego. 🎮',
];

/** Frases extra cuando falla una PK (nivel 2). */
export const pkFailurePhrases: string[] = [
  'Eso no identifica a nadie: dos filas chocando como en la puerta del recreo. 🚪',
  'Unificador? Ni hablar: tu "clave" se repite más que el café en la oficina. ☕',
];

/** Frases extra cuando falla una forma normal (nivel 5). */
export const nfFailurePhrases: Record<string, string[]> = {
  '1FN': [
    'Celda con comas... eso no es una columna, es una lista de la compra. 🛒',
    'Tu tabla viola la 1FN más que un colegio en hora punta. 🏫',
  ],
  '2FN': [
    'Dependencia parcial: tu PK compuesta está pidiendo a gritos que la dividas. 🪓',
    'La 2FN ha visto esto y ha cerrado el portátil. 💻',
  ],
  '3FN': [
    'Transitividad detectada: el dato de otro tema viajando en la tabla equivocada. 🚌',
    'Tu presupuesto del departamento se ha colado en la nómina otra vez. 🤡',
  ],
};

/** Frases extra cuando falla una cardinalidad (nivel 3). */
export const cardinalityFailurePhrases: string[] = [
  'Te has liado más que un cable de red tras una mudanza. 🔌',
  'Las dos preguntas Sí/No eran más fáciles que parecían... 😅',
];

/** Hash determinista: misma frase para el mismo reto. */
export function pickPhrase(id: string, phrases: string[]): string {
  if (phrases.length === 0) return '';
  let hash = 0;
  for (let i = 0; i < id.length; i++) {
    hash = (hash * 31 + id.charCodeAt(i)) >>> 0;
  }
  return phrases[hash % phrases.length];
}

/** Frase de éxito determinista para un reto. */
export function successJoke(id: string): string {
  return pickPhrase(`ok:${id}`, successPhrases);
}

/** Frase de fallo determinista, con variante según el tipo de error. */
export function failureJoke(
  id: string,
  kind?: { nf?: string; pk?: boolean; cardinality?: boolean },
): string {
  if (kind?.nf && nfFailurePhrases[kind.nf]) {
    return pickPhrase(`nf:${id}`, nfFailurePhrases[kind.nf]);
  }
  if (kind?.pk) {
    return pickPhrase(`pk:${id}`, pkFailurePhrases);
  }
  if (kind?.cardinality) {
    return pickPhrase(`card:${id}`, cardinalityFailurePhrases);
  }
  return pickPhrase(`ko:${id}`, failurePhrases);
}
