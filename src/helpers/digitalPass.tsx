import QRCode from "qrcode";
import { renderToStaticMarkup } from "react-dom/server";
import { BotanicalSprig } from "../components/BotanicalSprig";
import { wedding } from "../data";

export type PassGuest = { folio: string; guestName: string; attendance: "yes" | "no"; adults: number; children: number };

export async function generateDigitalPass(guest: PassGuest): Promise<Blob> {
  if (guest.attendance !== "yes") throw new Error("Solo se generan pases para asistencia confirmada.");
  if (!guest.folio || !guest.guestName || !Number.isInteger(guest.adults) || !Number.isInteger(guest.children) || guest.adults < 0 || guest.children < 0) throw new Error("Los datos del pase están incompletos.");
  await Promise.all([
    document.fonts.load('500 60px "Cormorant Garamond"'),
    document.fonts.load('600 70px "Cormorant Garamond"'),
    document.fonts.load('400 26px "Montserrat"'),
    document.fonts.load('400 100px "Pinyon Script"'),
  ]);
  const canvas = document.createElement("canvas");
  canvas.width = 1080; canvas.height = 1600;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("No se pudo crear la imagen.");
  const styles = getComputedStyle(document.documentElement);
  const color = (name: string, fallback: string) => styles.getPropertyValue(name).trim() || fallback;
  const plum = color("--plum", "#675680");
  const ivory = color("--ivory", wedding.colors.warmIvory);
  const lavender = color("--lavender", wedding.colors.lavender);
  const blue = color("--dusty-blue", wedding.colors.dustyBlue);
  const rose = color("--dusty-rose", wedding.colors.dustyRose);
  ctx.fillStyle = ivory; ctx.fillRect(0, 0, 1080, 1600);
  const wash = ctx.createLinearGradient(0, 0, 1080, 1600);
  wash.addColorStop(0, lavender); wash.addColorStop(.5, ivory); wash.addColorStop(1, blue);
  ctx.globalAlpha = .24; ctx.fillStyle = wash; ctx.fillRect(0, 0, 1080, 1600); ctx.globalAlpha = 1;
  ctx.strokeStyle = lavender; ctx.lineWidth = 2; ctx.strokeRect(35, 35, 1010, 1530);
  ctx.strokeStyle = rose; ctx.strokeRect(48, 48, 984, 1504);

  // Draw the actual invitation component as vector paths, keeping the PNG crisp.
  const sprig = new DOMParser().parseFromString(renderToStaticMarkup(<BotanicalSprig />), "image/svg+xml");
  function decorate(x: number, y: number, angle: number, tint: string) {
    ctx!.save(); ctx!.translate(x, y); ctx!.rotate(angle); ctx!.scale(1.4, 1.4); ctx!.globalAlpha = .25;
    sprig.querySelectorAll("path, circle").forEach(shape => {
      const stem = shape.classList.contains("sprig-stem");
      const bud = shape.parentElement?.classList.contains("sprig-bud");
      ctx!.fillStyle = bud ? rose : tint; ctx!.strokeStyle = tint; ctx!.lineWidth = 1.35;
      if (shape.tagName === "path") {
        const path = new Path2D(shape.getAttribute("d") || "");
        if (stem) ctx!.stroke(path); else ctx!.fill(path);
      } else {
        ctx!.beginPath(); ctx!.arc(Number(shape.getAttribute("cx")), Number(shape.getAttribute("cy")), Number(shape.getAttribute("r")), 0, Math.PI * 2); ctx!.fill();
      }
    });
    ctx!.restore();
  }
  decorate(-35, 85, -.3, lavender);
  decorate(1115, 1515, Math.PI - .3, blue);
  ctx.textAlign = "center"; ctx.fillStyle = plum;
  function text(value: string, y: number, size: number, family = '"Montserrat", sans-serif', maxWidth = 840, weight = 400) {
    let fitted = size;
    do { ctx!.font = `${weight} ${fitted}px ${family}`; if (ctx!.measureText(value).width <= maxWidth) break; fitted -= 1; } while (fitted > 12);
    ctx!.fillText(value, 540, y, maxWidth);
  }
  text("NUESTRA BODA", 140, 28);
  text(`${wedding.bride} & ${wedding.groom}`, 265, 112, '"Pinyon Script", "Cormorant Garamond", serif');
  ctx.strokeStyle = rose; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(310, 325); ctx.lineTo(770, 325); ctx.stroke();
  text("PASE DIGITAL", 380, 28);
  ctx.fillStyle = "#3E394C";
  text("Con mucho cariño, para", 438, 28);
  function wrap(value: string, size: number) {
    ctx!.font = `600 ${size}px "Cormorant Garamond", serif`;
    const result: string[] = []; let line = "";
    for (const word of value.trim().split(/\s+/)) {
      const candidate = line ? `${line} ${word}` : word;
      if (ctx!.measureText(candidate).width > 810 && line) { result.push(line); line = ""; }
      // Split even a single exceptionally long word safely.
      for (const char of (line ? " " : "") + word) {
        if (ctx!.measureText(line + char).width > 810) { result.push(line); line = ""; }
        line += char;
      }
    }
    if (line) result.push(line);
    return result;
  }
  let nameSize = 76; let lines = wrap(guest.guestName, nameSize);
  while (lines.length * nameSize * 1.08 > 140 && nameSize > 12) { nameSize -= 2; lines = wrap(guest.guestName, nameSize); }
  ctx.fillStyle = plum;
  lines.forEach((value, index) => text(value, 520 + index * nameSize * 1.08, nameSize, '"Cormorant Garamond", serif', 810, 600));
  const boxY = 520 + (lines.length - 1) * nameSize * 1.08 + 34;
  function panel(x: number, y: number, width: number, height: number, shadow = false) {
    ctx!.save();
    if (shadow) { ctx!.shadowColor = "rgba(62,57,76,.12)"; ctx!.shadowBlur = 22; ctx!.shadowOffsetY = 7; }
    ctx!.beginPath(); ctx!.roundRect(x, y, width, height, 24); ctx!.fillStyle = "#FFFFFF"; ctx!.fill();
    ctx!.shadowColor = "transparent"; ctx!.strokeStyle = lavender; ctx!.lineWidth = 2; ctx!.stroke(); ctx!.restore();
  }
  panel(150, boxY, 780, 154);
  ctx.fillStyle = plum;
  text(`${guest.adults} ${guest.adults === 1 ? "adulto" : "adultos"}  ·  ${guest.children} ${guest.children === 1 ? "menor" : "menores"}`, boxY + 62, 42);
  ctx.fillStyle = ivory; ctx.beginPath(); ctx.roundRect(285, boxY + 84, 510, 48, 24); ctx.fill();
  ctx.strokeStyle = "#496349"; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(312, boxY + 106); ctx.lineTo(320, boxY + 114); ctx.lineTo(335, boxY + 98); ctx.stroke();
  ctx.fillStyle = "#3E394C";
  text("Asistencia confirmada", boxY + 118, 27, '"Montserrat", sans-serif', 400);
  const qr = document.createElement("canvas");
  await QRCode.toCanvas(qr, guest.folio, { errorCorrectionLevel: "H", margin: 4, scale: 10, color: { dark: "#3E394C", light: "#FFFFFF" } });
  ctx.imageSmoothingEnabled = false;
  const qrY = boxY + 182;
  panel(370, qrY, 340, 340, true);
  // Four quiet-zone modules plus an additional white frame, no decoration over the QR.
  ctx.drawImage(qr, 400, qrY + 30, 280, 280);
  ctx.fillStyle = "#3E394C";
  text("Escanea en la entrada", qrY + 382, 30);
  text(`FOLIO: ${guest.folio}`, qrY + 422, 30);
  const eventY = qrY + 456;
  panel(130, eventY, 820, 205);
  ctx.fillStyle = "#3E394C";
  text(wedding.venue, eventY + 49, 43, '"Cormorant Garamond", serif', 680, 600);
  // Location pin and clock drawn as vectors, independent of emoji fonts.
  ctx.strokeStyle = plum; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(182, eventY + 31, 11, Math.PI, 0); ctx.lineTo(182, eventY + 58); ctx.closePath(); ctx.stroke();
  ctx.beginPath(); ctx.arc(182, eventY + 31, 3, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.arc(182, eventY + 94, 13, 0, Math.PI * 2); ctx.moveTo(182, eventY + 85); ctx.lineTo(182, eventY + 94); ctx.lineTo(190, eventY + 98); ctx.stroke();
  text(`${wedding.dateLabel} · ${wedding.receptionTime}`, eventY + 103, 29, '"Montserrat", sans-serif', 650);
  text(wedding.city, eventY + 151, 26, '"Montserrat", sans-serif', 730);
  text("RECEPCIÓN", eventY + 185, 23);
  text("Presenta este pase al llegar", 1540, 30);
  return new Promise((resolve, reject) => canvas.toBlob(blob => blob ? resolve(blob) : reject(new Error("No se pudo exportar el PNG.")), "image/png"));
}
