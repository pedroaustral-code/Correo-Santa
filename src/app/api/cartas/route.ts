import { NextResponse } from "next/server";
import {
  CARTAS_COLLECTION,
  Timestamp,
  getFirestore,
} from "@/lib/firestore";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const db = getFirestore();
    const snapshot = await db
      .collection(CARTAS_COLLECTION)
      .orderBy("createdAt", "desc")
      .limit(20)
      .get();

    const cartas = snapshot.docs.map((doc) => {
      const data = doc.data();
      const rawCreatedAt = data.createdAt;
      const createdAt =
        rawCreatedAt instanceof Timestamp
          ? rawCreatedAt.toDate().toISOString()
          : typeof rawCreatedAt === "string"
            ? rawCreatedAt
            : new Date().toISOString();

      return {
        id: doc.id,
        nombre: typeof data.nombre === "string" ? data.nombre : "un amigo",
        ciudad:
          typeof data.ciudad === "string"
            ? data.ciudad
            : "algún lugar del mundo",
        respuesta: typeof data.respuesta === "string" ? data.respuesta : "",
        createdAt,
      };
    });

    return NextResponse.json({ cartas });
  } catch (error) {
    console.error("Error obteniendo cartas recientes desde Firestore:", error);
    return NextResponse.json(
      { error: "No se pudieron obtener las cartas recientes." },
      { status: 500 }
    );
  }
}
