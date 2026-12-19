export const MAX_CARTA_LENGTH = 500;
const MAX_RECENT_LETTERS = 30;

export interface CartaInput {
  nombre: string;
  ciudad: string;
  carta: string;
}

export interface CartaRecord extends CartaInput {
  id: string;
  respuesta: string;
  fecha: string;
}

type PlantillaSanta = (input: CartaInput) => string;

const PLANTILLAS_SANTA: PlantillaSanta[] = [
  ({ nombre, ciudad }) =>
    `Querido/a ${nombre}:

¡Jo, jo, jo! Acabo de recibir tu carta aquí en el Polo Norte y me dio una alegría enorme leerla desde la lejana y hermosa ciudad de ${ciudad}. Muchas gracias por tomarte el tiempo de escribirme con tanto cariño.

Justo ahora los elfos están terminando de envolver los últimos paquetes en el taller mientras revisamos la lista con mucha atención. Rodolfo ya está preparando su nariz brillante para iluminar el cielo nocturno, y el trineo está casi listo para emprender vuelo rumbo a ${ciudad}.

Sigue compartiendo tu bondad y tu alegría con quienes te rodean. ¡Nos vemos muy pronto en Nochebuena!

Con todo mi cariño navideño,`,

  ({ nombre, ciudad }) =>
    `¡Hola, ${nombre}!

Qué emoción tan grande abrió nuestro buzón hoy cuando llegó tu sobre desde ${ciudad}. Te agradezco de corazón por tu carta y por mantener viva la magia de la Navidad.

Mientras te escribo esta postal junto a la chimenea, los elfos cantan villancicos y pulen cada detalle de los regalos. Rodolfo me pidió que te mande un saludo especial, pues ya está entrenando para guiar el trineo entre las nubes hasta llegar a ${ciudad}.

Guarda siempre esa ilusión en tu corazón y disfruta mucho de estas fiestas junto a tus seres queridos.

Un abrazo gigante desde el Polo Norte,`,

  ({ nombre, ciudad }) =>
    `Estimado/a ${nombre}:

Muchas gracias por tu maravillosa carta enviada desde ${ciudad}. Cada palabra que llega a mi escritorio llena de calor nuestro taller nevado y nos recuerda por qué esta época del año es tan especial.

Hoy mismo comentaba con los elfos lo bonito que es recibir noticias desde ${ciudad}. Ya tenemos el trineo bien cargado, los cascabeles suenan con fuerza y Rodolfo lidera con orgullo el camino para que ningún hogar se quede sin su dosis de magia navideña.

Te deseo una Navidad luminosa, llena de paz, abrazos y momentos inolvidables.

Con mucho afecto,`,

  ({ nombre, ciudad }) =>
    `Mi querido/a ${nombre}:

¡Qué alegría recibir tu carta desde ${ciudad}! Gracias por escribirme y compartir tus deseos conmigo. En el Polo Norte leemos cada mensaje con una taza de chocolate caliente y una gran sonrisa.

Los elfos están trabajando con muchísimo entusiasmo, y me aseguré de anotar tu nombre en el libro dorado de esta Navidad. El trineo ya reluce en el patio nevado y Rodolfo está impaciente por despegar hacia el cielo de ${ciudad}.

Nunca dejes de creer en la magia de los buenos deseos. ¡Feliz Navidad!

Tu amigo del Polo Norte,`,
];

/**
 * Genera una respuesta cálida y festiva de Santa Claus usando plantillas locales.
 *
 * Diseñada para reemplazarse fácilmente en el futuro por una llamada asíncrona
 * a un modelo de IA (por ejemplo, Gemini), manteniendo la misma firma de entrada
 * y salida.
 */
export function generarRespuesta({ nombre, ciudad, carta }: CartaInput): string {
  const semilla =
    nombre.length +
    ciudad.length +
    carta.length +
    Math.floor(Math.random() * PLANTILLAS_SANTA.length);
  const indice = semilla % PLANTILLAS_SANTA.length;
  return PLANTILLAS_SANTA[indice]({ nombre, ciudad, carta });
}

interface SantaStore {
  cartas: CartaRecord[];
}

const globalForSanta = globalThis as typeof globalThis & {
  __santaStore?: SantaStore;
};

function getStore(): SantaStore {
  if (!globalForSanta.__santaStore) {
    globalForSanta.__santaStore = {
      cartas: [],
    };
  }
  return globalForSanta.__santaStore;
}

export function guardarCarta(
  input: CartaInput,
  respuestaPersonalizada?: string
): CartaRecord {
  const nombre = input.nombre.trim();
  const ciudad = input.ciudad.trim();
  const carta = input.carta.trim();

  const respuesta =
    respuestaPersonalizada?.trim() ||
    generarRespuesta({ nombre, ciudad, carta });

  const registro: CartaRecord = {
    id: crypto.randomUUID(),
    nombre,
    ciudad,
    carta,
    respuesta,
    fecha: new Date().toISOString(),
  };

  const store = getStore();
  store.cartas.unshift(registro);
  if (store.cartas.length > MAX_RECENT_LETTERS) {
    store.cartas.length = MAX_RECENT_LETTERS;
  }

  return registro;
}

export function obtenerCartasRecientes(): CartaRecord[] {
  return [...getStore().cartas];
}
