import { normalizePhone } from "./guestInvitation";
import type { GuestRow } from "../database/guests";

const normalize = (value: string) => value.trim().normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
export function validateGuestRows(rows: string[][]): GuestRow[] {
  const headers = rows[0]?.map(normalize) ?? [];
  const columns = ["folio", "nombre", "adultos", "ninos", "mesa"].map(name => {
    if (headers.filter(value => value === name).length !== 1) throw new Error(`La columna ${name} debe aparecer una vez en la primera fila.`);
    return headers.indexOf(name);
  });
  const phoneColumn = headers.indexOf("telefono");
  if (headers.filter(value => value === "telefono").length > 1) throw new Error("La columna Teléfono no puede repetirse.");
  const seen = new Set<string>();
  const guests: GuestRow[] = [];
  rows.slice(1).forEach((row, index) => {
    if (row.every(value => !value.trim())) return;
    const [folioValue, name, adultsValue, childrenValue, table] = columns.map(column => (row[column] ?? "").trim());
    const folio = folioValue.toUpperCase();
    const fail = (message: string): never => { throw new Error(`Fila ${index + 2}: ${message}`); };
    if (!/^[A-Z0-9_-]{1,100}$/.test(folio)) fail("el folio debe tener entre 1 y 100 letras, números, guiones o guiones bajos.");
    if (seen.has(folio)) fail(`el folio ${folio} está duplicado.`);
    if (!name || name.length > 200) fail("el nombre es obligatorio y admite hasta 200 caracteres.");
    const count = (value: string, label: string) => {
      if (!/^\d+$/.test(value) || Number(value) > 100) fail(`${label} debe ser un entero entre 0 y 100.`);
      return Number(value);
    };
    if (table.length > 100) fail("la mesa admite hasta 100 caracteres.");
    let phone: string | undefined;
    if (phoneColumn !== -1) {
      try { phone = normalizePhone((row[phoneColumn] ?? "").trim()); }
      catch { fail("el teléfono debe tener entre 10 y 15 dígitos."); }
    }
    guests.push({ folio, name, adults: count(adultsValue, "Adultos"), children: count(childrenValue, "Niños"), table, ...(phone !== undefined ? { phone } : {}) });
    seen.add(folio);
  });
  if (!guests.length) throw new Error("El archivo no contiene invitados.");
  return guests;
}
export async function readGuestExcel(file: File): Promise<GuestRow[]> {
  if (!/\.xlsx$/i.test(file.name)) throw new Error("Selecciona un archivo Excel .xlsx.");
  if (file.size > 5 * 1024 * 1024) throw new Error("El archivo debe pesar menos de 5 MB.");
  const { default: ExcelJS } = await import("exceljs");
  const workbook = new ExcelJS.Workbook();
  await workbook.xlsx.load(await file.arrayBuffer());
  const sheet = workbook.worksheets[0];
  if (!sheet) throw new Error("El Excel no contiene hojas.");
  if (sheet.rowCount > 10001 || sheet.columnCount > 100) throw new Error("El archivo admite hasta 10,000 invitados y 100 columnas.");
  const rows: string[][] = [];
  for (let number = 1; number <= sheet.rowCount; number++) {
    const row = sheet.getRow(number);
    const values: string[] = [];
    for (let column = 1; column <= sheet.columnCount; column++) {
      const cell = row.getCell(column);
      if (cell.type === 6) throw new Error(`Fila ${number}: sustituye las fórmulas por valores.`);
      values.push(cell.text);
    }
    rows.push(values);
  }
  return validateGuestRows(rows);
}
export async function downloadGuestTemplate() {
  const { default: ExcelJS } = await import("exceljs");
  const workbook = new ExcelJS.Workbook();
  const sheet = workbook.addWorksheet("Invitados");
  sheet.addRow(["Folio", "Nombre", "Adultos", "Niños", "Mesa", "Teléfono"]);
  sheet.addRow(["FAM001", "Familia García", 2, 1, "5", ""]);
  sheet.getColumn(1).numFmt = "@";
  sheet.columns.forEach(column => { column.width = 22; });
  const buffer = await workbook.xlsx.writeBuffer();
  const url = URL.createObjectURL(new Blob([buffer], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = "plantilla-invitados.xlsx";
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
