import { FieldValue, Firestore, Timestamp } from "@google-cloud/firestore";

export const CARTAS_COLLECTION = "cartas";

const PROJECT_ID = process.env.GOOGLE_CLOUD_PROJECT || "gdp-event-6rrqou";

const globalForFirestore = globalThis as typeof globalThis & {
  __firestoreClient?: Firestore;
};

export function getFirestore(): Firestore {
  if (!globalForFirestore.__firestoreClient) {
    globalForFirestore.__firestoreClient = new Firestore({
      projectId: PROJECT_ID,
    });
  }
  return globalForFirestore.__firestoreClient;
}

export { FieldValue, Timestamp };
