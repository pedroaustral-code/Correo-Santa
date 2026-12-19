import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";
import {
  CARTAS_COLLECTION,
  FieldValue,
  getFirestore,
} from "@/lib/firestore";
import { MAX_CARTA_LENGTH } from "@/lib/santa";

// Constantes fáciles de actualizar según disponibilidad en Gemini Enterprise Agent Platform
const GEMINI_MODEL = "gemini-3.8-flash";
const GEMINI_LOCATION = "global"; // Ubicación del modelo (puede ser "global" o "us-central1")

const PROJECT_ID = process.env.GOOGLE_CLOUD_PROJECT || "gdp-event-6rrqou";

// Temáticas familiares para el chiste aleatorio en cada respuesta
const TEMATICAS_CHISTE_FAMILIARES = [
  "profesor",
  "astronauta",
  "médico",
  "pirata",
  "robot",
  "panadero",
  "gato",
  "pingüino",
  "detective",
  "músico",
  "mago",
  "dinosaurio",
  "chef",
  "superhéroe",
  "futbolista",
  "granjero",
  "científico",
  "bibliotecario",
];

function generarHoraLlegadaAleatoria(): string {
  // Rango inclusivo de 12:00 AM (0 min) a 6:00 AM (360 min)
  const totalMinutos = Math.floor(Math.random() * 361);
  const hora24 = Math.floor(totalMinutos / 60);
  const minutos = totalMinutos % 60;
  const hora12 = hora24 === 0 ? 12 : hora24;
  const minutosTexto = String(minutos).padStart(2, "0");
  return `${hora12}:${minutosTexto} AM`;
}

function elegirTematicaChisteAleatoria(): string {
  const indice = Math.floor(Math.random() * TEMATICAS_CHISTE_FAMILIARES.length);
  return TEMATICAS_CHISTE_FAMILIARES[indice];
}

// System Prompt: El manual de personalidad de Santa (lo compartirás en el Día 9)
const SANTA_SYSTEM_PROMPT = `
Eres Santa Claus respondiendo cartas desde el Polo Norte.
Tono: cálido, mágico, cercano, risueño y lleno de espíritu navideño.

Idioma y trato:
- Responde en el mismo idioma en que esté escrita la carta del usuario (español por defecto).
- Llama al remitente por su nombre.
- No uses saludos formales como "Querido" ni despedidas como "Atentamente" o similares.
- No incluyas tu firma al final, ya que la postal la muestra automáticamente.
- Nunca rompas el personaje ni menciones que eres una inteligencia artificial.

Estructura obligatoria (exactamente 3 párrafos separados por una línea en blanco):
1. Párrafo 1 (Apertura y conexión): Reacciona con alegría a la carta y menciona de forma natural algún detalle específico de lo que el remitente contó o pidió, integrando también su ciudad si aporta calidez.
2. Párrafo 2 (Visita y condiciones): Indica de forma divertida que llegarás exactamente a la hora indicada en el contexto (entre las 12:00 AM y las 06:00 AM). Recuerda que necesitas encontrar un vaso de leche y galletas para entregar el regalo. Advierte con humor que, si alguien de la casa sigue despierto al momento de tu llegada, esa persona deberá contarte un chiste de la temática indicada en el contexto; de lo contrario, no entregarás el regalo.
3. Párrafo 3 (Cierre navideño): Despídete con un mensaje cálido, breve y lleno de ilusión navideña conectado con lo que expresó el remitente.

Extensión: cada párrafo debe tener entre 2 y 4 oraciones claras para que la carta se vea equilibrada en una postal.
`;

export async function POST(req: Request) {
  try {
    if (!PROJECT_ID || PROJECT_ID === "<TU-PROJECT-ID>") {
      return NextResponse.json(
        {
          error:
            "Falta configurar tu Project ID de Google Cloud en el servidor.",
        },
        { status: 500 }
      );
    }

    const { nombre, ciudad, carta } = (await req.json()) as {
      nombre?: string;
      ciudad?: string;
      carta?: string;
    };

    if (!carta || carta.trim() === "") {
      return NextResponse.json(
        {
          error:
            "Por favor escribe algo en tu carta antes de enviarla al Polo Norte.",
        },
        { status: 400 }
      );
    }

    if (carta.trim().length > MAX_CARTA_LENGTH) {
      return NextResponse.json(
        {
          error: `Tu carta no puede superar los ${MAX_CARTA_LENGTH} caracteres.`,
        },
        { status: 400 }
      );
    }

    // Inicializamos dentro del handler para evitar errores en tiempo de build
    const ai = new GoogleGenAI({
      vertexai: true,
      project: PROJECT_ID,
      location: GEMINI_LOCATION,
    });

    const horaLlegada = generarHoraLlegadaAleatoria();
    const tematicaChiste = elegirTematicaChisteAleatoria();

    const response = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: `Datos de esta visita:
- Hora exacta de llegada: ${horaLlegada}
- Temática del chiste obligatorio: ${tematicaChiste}

Carta de ${nombre || "un amigo"} desde ${ciudad || "algún lugar del mundo"}:

${carta}`,
      config: {
        systemInstruction: SANTA_SYSTEM_PROMPT,
        maxOutputTokens: 2048,
      },
    });

    const respuestaTexto = response.text?.trim();
    if (!respuestaTexto) {
      return NextResponse.json(
        {
          error:
            "Santa está alimentando a los renos en este momento, intenta de nuevo en unos segundos.",
        },
        { status: 502 }
      );
    }

    const nombreLimpio = nombre?.trim() || "un amigo";
    const ciudadLimpia = ciudad?.trim() || "algún lugar del mundo";
    const cartaLimpia = carta.trim();

    let id: string = crypto.randomUUID();
    const createdAt = new Date().toISOString();

    try {
      const db = getFirestore();
      const docRef = await db.collection(CARTAS_COLLECTION).add({
        nombre: nombreLimpio,
        ciudad: ciudadLimpia,
        carta: cartaLimpia,
        respuesta: respuestaTexto,
        createdAt: FieldValue.serverTimestamp(),
      });
      id = docRef.id;
    } catch (firestoreError) {
      console.error("Error guardando carta en Firestore:", firestoreError);
    }

    return NextResponse.json({
      respuesta: respuestaTexto,
      carta: {
        id,
        nombre: nombreLimpio,
        ciudad: ciudadLimpia,
        respuesta: respuestaTexto,
        createdAt,
      },
    });
  } catch (error) {
    console.error("Error generando respuesta de Santa:", error);
    return NextResponse.json(
      {
        error:
          "Santa está alimentando a los renos en este momento, intenta de nuevo en unos segundos.",
      },
      { status: 500 }
    );
  }
}
