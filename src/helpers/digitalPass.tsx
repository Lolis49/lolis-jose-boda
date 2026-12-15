import QRCode from "qrcode";
import { renderToStaticMarkup } from "react-dom/server";
import { BotanicalSprig } from "../components/BotanicalSprig";
import { wedding } from "../data";

export type PassGuest = { folio: string; guestName: string; attendance: "yes" | "no"; adults: number; children: number };

type SpacedCtx = CanvasRenderingContext2D & { letterSpacing?: string };

export async function generateDigitalPass(guest: PassGuest): Promise<Blob> {
  if (guest.attendance !== "yes") throw new Error("Solo se generan pases para asistencia confirmada.");
  if (!guest.folio || !guest.guestName || !Number.isInteger(guest.adults) || !Number.isInteger(guest.children) || guest.adults < 0 || guest.children < 0) throw new Error("Los datos del pase están incompletos.");
  // Asegúrate de que el <link> de Google Fonts incluya Montserrat 400;500;600
  await Promise.all([
    document.fonts.load('500 60px "Cormorant Garamond"'),
    document.fonts.load('600 70px "Cormorant Garamond"'),
    document.fonts.load('400 26px "Montserrat"'),
    document.fonts.load('500 26px "Montserrat"'),
    document.fonts.load('600 26px "Montserrat"'),
    document.fonts.load('italic 400 112px "Cormorant Garamond"'),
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
  const ink = color("--ink", "#3E394C");
  const olive = "#496349";
  const SANS = '"Montserrat", sans-serif';
  const SERIF = '"Cormorant Garamond", serif';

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
  // Recortadas al marco interior para que no crucen las líneas del borde.
  ctx.save(); ctx.beginPath(); ctx.rect(48, 48, 984, 1504); ctx.clip();
  decorate(-35, 85, -.3, lavender);
  decorate(1115, 1515, Math.PI - .3, blue);
  ctx.restore();

  // Flowers stay within the outer margins, clear of guest details and the QR.
  function flower(x: number, y: number, radius: number, tint: string) {
    ctx!.save(); ctx!.translate(x, y);
    ctx!.shadowColor = "rgba(103,86,128,.12)"; ctx!.shadowBlur = 6;
    for (let layer = 0; layer < 3; layer++) {
      const size = radius * (1 - layer * .25);
      for (let petal = 0; petal < 7; petal++) {
        ctx!.save(); ctx!.rotate(petal * Math.PI * 2 / 7 + layer * .45);
        ctx!.beginPath(); ctx!.ellipse(0, -size * .48, size * .43, size * .64, 0, 0, Math.PI * 2);
        ctx!.fillStyle = tint; ctx!.fill();
        ctx!.shadowColor = "transparent";
        ctx!.strokeStyle = "rgba(255,255,255,.65)"; ctx!.lineWidth = 1.2; ctx!.stroke();
        ctx!.restore();
      }
    }
    ctx!.shadowColor = "transparent";
    ctx!.fillStyle = "#C6A66F";
    ctx!.beginPath(); ctx!.arc(0, 0, radius * .13, 0, Math.PI * 2); ctx!.fill();
    ctx!.restore();
  }
  function floralCorner(x: number, y: number, angle: number) {
    ctx!.save(); ctx!.translate(x, y); ctx!.rotate(angle);
    ctx!.strokeStyle = "#929D85"; ctx!.lineWidth = 2;
    // Tallo más corto (95 en vez de 125) para que no corra suelto sobre el marco.
    ctx!.beginPath(); ctx!.moveTo(0, 95); ctx!.quadraticCurveTo(-12, -12, 95, 0); ctx!.stroke();
    for (const [leafX, leafY, rotation] of [[7, 83, -.45], [15, 49, .45], [49, 15, 1.1], [83, 7, 1.95]]) {
      ctx!.save(); ctx!.translate(leafX, leafY); ctx!.rotate(rotation);
      ctx!.fillStyle = "#A8B39B";
      ctx!.beginPath(); ctx!.moveTo(0, 0);
      ctx!.bezierCurveTo(-30, -9, -30, -35, -23, -43);
      ctx!.bezierCurveTo(-3, -35, 6, -16, 0, 0); ctx!.fill(); ctx!.restore();
    }
    flower(5, 67, 22, lavender);
    flower(65, 4, 25, lavender);
    flower(13, 13, 39, rose);
    ctx!.restore();
  }
  floralCorner(1027, 53, Math.PI / 2);
  floralCorner(53, 1547, -Math.PI / 2);

  // ---------- Texto ----------
  ctx.textAlign = "center"; ctx.fillStyle = plum;
  function text(value: string, y: number, size: number, family = SANS, maxWidth = 840, weight = 400, spacing = 0) {
    ctx!.save();
    if (spacing) (ctx as SpacedCtx).letterSpacing = `${spacing}px`;
    let fitted = size;
    do { ctx!.font = `${weight} ${fitted}px ${family}`; if (ctx!.measureText(value).width <= maxWidth) break; fitted -= 1; } while (fitted > 12);
    ctx!.fillText(value, 540 + spacing / 2, y, maxWidth);
    ctx!.restore();
  }
  function wrapPlain(value: string, font: string, maxWidth: number) {
    ctx!.font = font;
    const out: string[] = []; let line = "";
    for (const word of value.trim().split(/\s+/)) {
      const next = line ? `${line} ${word}` : word;
      if (ctx!.measureText(next).width > maxWidth && line) { out.push(line); line = word; } else line = next;
    }
    if (line) out.push(line);
    return out;
  }

  // Una sola etiqueta superior (antes eran dos líneas apiladas).
  text("NUESTRA BODA  ·  PASE DIGITAL", 132, 26, SANS, 700, 500, 4);

  // Match the invitation heading: serif names with a lavender italic ampersand.
  const nameParts = [
    { value: wedding.bride, tint: ink, style: "500" },
    { value: " & ", tint: lavender, style: "italic 400" },
    { value: wedding.groom, tint: ink, style: "500" },
  ];
  let headingSize = 112;
  function measureNames() {
    return nameParts.map(part => {
      ctx!.font = `${part.style} ${headingSize}px "Cormorant Garamond", serif`;
      return ctx!.measureText(part.value).width;
    });
  }
  let nameWidths = measureNames();
  while (nameWidths.reduce((sum, width) => sum + width, 0) > 840 && headingSize > 12) {
    headingSize--; nameWidths = measureNames();
  }
  ctx.save(); ctx.textAlign = "left";
  let nameX = 540 - nameWidths.reduce((sum, width) => sum + width, 0) / 2;
  nameParts.forEach((part, index) => {
    ctx.font = `${part.style} ${headingSize}px "Cormorant Garamond", serif`;
    ctx.fillStyle = part.tint; ctx.fillText(part.value, nameX, 265);
    nameX += nameWidths[index];
  });
  ctx.restore();
  ctx.strokeStyle = rose; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(310, 325); ctx.lineTo(770, 325); ctx.stroke();

  ctx.fillStyle = ink;
  text("Con mucho cariño, para", 392, 36, SERIF, 700, 500);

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
  // "Fam García" -> "Familia García". Reduce el tamaño antes de saltar a dos líneas.
  const displayName = guest.guestName.trim().replace(/^fam\.?\s+/i, "Familia ");
  const nameY = 478;
  let nameSize = 76; let lines = wrap(displayName, nameSize);
  while (lines.length * nameSize * 1.08 > 112 && nameSize > 12) { nameSize -= 2; lines = wrap(displayName, nameSize); }
  ctx.fillStyle = plum;
  lines.forEach((value, index) => text(value, nameY + index * nameSize * 1.08, nameSize, SERIF, 810, 600));
  const boxY = nameY + (lines.length - 1) * nameSize * 1.08 + 38;

  function panel(x: number, y: number, width: number, height: number, shadow = false) {
    ctx!.save();
    if (shadow) { ctx!.shadowColor = "rgba(62,57,76,.12)"; ctx!.shadowBlur = 22; ctx!.shadowOffsetY = 7; }
    ctx!.beginPath(); ctx!.roundRect(x, y, width, height, 24); ctx!.fillStyle = "#FFFFFF"; ctx!.fill();
    ctx!.shadowColor = "transparent"; ctx!.strokeStyle = lavender; ctx!.lineWidth = 2; ctx!.stroke(); ctx!.restore();
  }

  // Todas las tarjetas rectangulares comparten x=130, ancho=820.
  panel(130, boxY, 820, 146);
  ctx.fillStyle = plum;
  text(`${guest.adults} ${guest.adults === 1 ? "adulto" : "adultos"}  ·  ${guest.children} ${guest.children === 1 ? "menor" : "menores"}`, boxY + 60, 42);

  // Píldora de confirmación: check + texto centrados como un solo grupo.
  const pillY = boxY + 80;
  ctx.fillStyle = "#EEF2EA"; ctx.beginPath(); ctx.roundRect(285, pillY, 510, 48, 24); ctx.fill();
  const okLabel = "Asistencia confirmada";
  ctx.font = `500 27px ${SANS}`;
  const okW = ctx.measureText(okLabel).width;
  const gx = 540 - (44 + okW) / 2;
  ctx.strokeStyle = olive; ctx.lineWidth = 4; ctx.lineCap = "round"; ctx.lineJoin = "round";
  ctx.beginPath(); ctx.moveTo(gx, pillY + 25); ctx.lineTo(gx + 9, pillY + 34); ctx.lineTo(gx + 26, pillY + 15); ctx.stroke();
  ctx.lineCap = "butt"; ctx.lineJoin = "miter";
  ctx.save(); ctx.textAlign = "left"; ctx.fillStyle = ink; ctx.fillText(okLabel, gx + 44, pillY + 34); ctx.restore();

  // QR a tamaño nativo (sin reescalar) para que cada módulo tenga píxeles enteros.
  // Si el nombre ocupa dos líneas, el QR baja de escala para no chocar con el pie.
  const qrScale = lines.length > 1 ? 8 : 10;
  const qr = document.createElement("canvas");
  await QRCode.toCanvas(qr, guest.folio, { errorCorrectionLevel: "H", margin: 4, scale: qrScale, color: { dark: ink, light: "#FFFFFF" } });
  ctx.imageSmoothingEnabled = false;
  const qrY = boxY + 146 + 28;
  const qrPanel = qr.width + 40;
  panel(540 - qrPanel / 2, qrY, qrPanel, qrPanel, true);
  ctx.drawImage(qr, 540 - qr.width / 2, qrY + 20);

  ctx.fillStyle = ink;
  text("Escanea en la entrada", qrY + qrPanel + 46, 28);
  text(`FOLIO: ${guest.folio}`, qrY + qrPanel + 94, 34, SANS, 700, 600, 3);

  // Tarjeta del evento: etiqueta arriba, lugar, fecha protagonista y dirección en 2 líneas.
  const eventY = qrY + qrPanel + 94 + 34;
  const address = wedding.city.replace(/,(?=\S)/g, ", ");
  const addressLines = wrapPlain(address, `400 26px ${SANS}`, 720);
  const eventH = 234 + (addressLines.length - 1) * 36;
  panel(130, eventY, 820, eventH);
  ctx.fillStyle = plum;
  text("RECEPCIÓN", eventY + 48, 22, SANS, 400, 500, 4);
  ctx.fillStyle = ink;
  text(wedding.venue, eventY + 106, 48, SERIF, 720, 600);
  text(`${wedding.dateLabel} · ${wedding.receptionTime}`, eventY + 158, 30, SANS, 740, 600);
  ctx.strokeStyle = rose; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(300, eventY + 176); ctx.lineTo(780, eventY + 176); ctx.stroke();
  addressLines.forEach((line, index) => text(line, eventY + 206 + index * 36, 26, SANS, 740, 400));

  ctx.fillStyle = plum;
  text("Presenta este pase al llegar", 1510, 36, SERIF, 700, 500);
  return new Promise((resolve, reject) => canvas.toBlob(blob => blob ? resolve(blob) : reject(new Error("No se pudo exportar el PNG.")), "image/png"));
}
