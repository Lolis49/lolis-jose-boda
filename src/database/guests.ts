import { collection, doc, getDoc, getDocs, writeBatch } from "firebase/firestore";
import { db } from "./firebase";
import type { Guest } from "../data";

export type GuestRow = Guest & { folio: string; phone?: string };
export async function getGuest(folio: string): Promise<Guest | null> {
  const result = await getDoc(doc(db, "guests", folio));
  return result.exists() ? result.data() as Guest : null;
}
export async function listGuests(): Promise<GuestRow[]> {
  const [guests, contacts] = await Promise.all([
    getDocs(collection(db, "guests")), getDocs(collection(db, "guestContacts")),
  ]);
  const phones = new Map(contacts.docs.map(item => [item.id, item.data().phone as string]));
  return guests.docs.map(item => ({ ...item.data(), folio: item.id, phone: phones.get(item.id) ?? "" }) as GuestRow)
    .sort((a, b) => a.name.localeCompare(b.name, "es"));
}
export async function updateGuest({ folio, phone = "", ...guest }: GuestRow) {
  const batch = writeBatch(db);
  batch.update(doc(db, "guests", folio), guest);
  batch.set(doc(db, "guestContacts", folio), { phone });
  await batch.commit();
}
export async function deleteGuest(folio: string) {
  const batch = writeBatch(db);
  batch.delete(doc(db, "guests", folio));
  batch.delete(doc(db, "guestContacts", folio));
  await batch.commit();
}
export async function importGuests(rows: GuestRow[], progress: (count: number) => void) {
  for (let offset = 0; offset < rows.length; offset += 200) {
    const batch = writeBatch(db);
    for (const { folio, phone, ...guest } of rows.slice(offset, offset + 200)) {
      batch.set(doc(db, "guests", folio), guest);
      if (phone !== undefined) batch.set(doc(db, "guestContacts", folio), { phone });
    }
    await batch.commit();
    progress(Math.min(offset + 200, rows.length));
  }
}
