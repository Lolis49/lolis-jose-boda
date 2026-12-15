import { wedding } from "../data";
﻿import type { GuestRow } from "../database/guests";

export function normalizePhone(value: string): string {
  const digits = value.replace(/[\s()+.-]/g, "");
  if (!digits) return "";
  if (!/^\d{10,15}$/.test(digits)) throw new Error("Escribe un teléfono de 10 a 15 dígitos, incluyendo la clave de país si es internacional.");
  return digits.length === 10 ? `52${digits}` : digits;
}
export function invitationLink(folio: string, currentUrl = window.location.href) {
  const url = new URL(currentUrl);
  url.search = "";
  url.hash = "";
  url.searchParams.set("folio", folio);
  return url.toString();
}
export function invitationWhatsApp(guest: GuestRow, currentUrl = window.location.href) {
  const phone = normalizePhone(guest.phone ?? "");
  const message = `¡Hola, ${guest.name}! 💜✨

Hay días que se quedan para siempre en el corazón, y queremos que tú estés en el más importante de nuestra vida.🤍

Con el corazón lleno de alegría queremos contarte que... ¡nos casamos!  💍🌿

Fecha: *9 de octubre de 2027*  nos encantaría que seas parte de este día tan importante para nosotros. 🥂🤍

Hemos preparado una invitación digital pensada especialmente para ti 💌
👉 ${invitationLink(guest.folio, currentUrl)}

En ella encontrarás todos los detalles: ubicación, horarios y más. 🌸

📅 Te pedimos de corazón que confirmes tu asistencia a más tardar el  ${wedding.rsvpDeadline} desde el mismo enlace.
✨ Importante: tu pase digital se enviará únicamente después de confirmar tu asistencia, así que no lo dejes para después. 🤍

Gracias por ser parte de nuestra historia, por tu cariño y por acompañarnos en este paso tan especial. Tu presencia será uno de los mejores regalos de ese día. 🫶💜

Con cariño,
Lolis y José 💜`;
  return phone ? `https://wa.me/${phone}?text=${encodeURIComponent(message)}` : `https://api.whatsapp.com/send?text=${encodeURIComponent(message)}`;
}
