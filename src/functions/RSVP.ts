import { collection, addDoc, query, where, getDocs, serverTimestamp } from "firebase/firestore";
import { db } from "../database/firebase";

export async function getExistingRSVP(folio: string) {
  const q = query(collection(db, "rsvps"), where("folio", "==", folio));
  const snapshot = await getDocs(q);
  if (snapshot.empty) return null;

  const doc = snapshot.docs[0];
  return { id: doc.id, ...doc.data() } as {
    id: string;
    folio: string;
    guestName: string;
    attendance: "yes" | "no";
    adults: number;
    children: number;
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
    await addDoc(collection(db, "rsvps"), {
      folio,
      guestName,
      attendance,
      adults,
      children,
      createdAt: serverTimestamp(),
    });
    return { success: true };
  } catch (error) {
    console.error("Error guardando RSVP:", error);
    return { success: false, error };
  }
}

