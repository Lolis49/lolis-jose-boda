import { doc, getDoc, runTransaction, serverTimestamp } from "firebase/firestore";
import { db } from "../database/firebase";

export async function getExistingRSVP(folio: string) {
  const snapshot = await getDoc(doc(db, "rsvpStatus", folio));
  if (!snapshot.exists()) return null;
  return { id: snapshot.id, ...snapshot.data() } as {
    id: string;
    attendance: "yes" | "no";
  };
}

export async function saveRSVP({
  folio,
  guestName,
  attendance,
  adults,
  children,
}: {
  folio: string;
  guestName: string;
  attendance: "yes" | "no";
  adults: number;
  children: number;
}) {
  try {
    await runTransaction(db, async (transaction) => {
      const reference = doc(db, "rsvps", folio);
      const status = doc(db, "rsvpStatus", folio);
      if ((await transaction.get(status)).exists()) throw new Error("Este folio ya respondió el RSVP.");
      transaction.set(reference, {
        folio,
        guestName,
        attendance,
        adults,
        children,
        createdAt: serverTimestamp(),
      });
      transaction.set(status, { attendance });
    });
    return { success: true };
  } catch (error) {
    console.error("Error guardando RSVP:", error);
    return { success: false, error };
  }
}

