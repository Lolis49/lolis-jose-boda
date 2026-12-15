import { GuestActionsMenu } from "./GuestActionsMenu";
﻿import { useEffect, useState } from "react";
import { importGuests, listGuests, updateGuest, deleteGuest, type GuestRow } from "../database/guests";
import { downloadGuestTemplate, readGuestExcel } from "../helpers/guestExcel";

import { normalizePhone, invitationLink } from "../helpers/guestInvitation";

export function AdminGuests() {
  const [guests, setGuests] = useState<GuestRow[]>([]);
  const [preview, setPreview] = useState<GuestRow[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [editing, setEditing] = useState<GuestRow | null>(null);
  const [removing, setRemoving] = useState<GuestRow | null>(null);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(0);
  async function saveEdit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!editing) return;
    setError(""); setNotice("");
    try {
      const updated = { ...editing, name: editing.name.trim(), table: editing.table.trim(), phone: normalizePhone(editing.phone ?? "") };
      if (!updated.name || updated.name.length > 200 || updated.table.length > 100 ||
        ![updated.adults, updated.children].every(value => Number.isInteger(value) && value >= 0 && value <= 100)) {
        throw new Error("Revisa el nombre, la mesa y las cantidades de invitados (enteros entre 0 y 100).");
      }
      setBusy(true);
      await updateGuest(updated);
      setGuests(previous => previous.map(row => row.folio === updated.folio ? updated : row).sort((a, b) => a.name.localeCompare(b.name, "es")));
      setEditing(null); setNotice("Invitado actualizado. Las respuestas y pases anteriores conservan sus datos originales.");
    } catch (error) { setError(error instanceof Error && !("code" in error) ? error.message : "No se pudo guardar. Revisa la conexión y las reglas de Firestore."); }
    finally { setBusy(false); }
  }
  async function confirmDelete() {
    if (!removing) return;
    setBusy(true); setError(""); setNotice("");
    try {
      await deleteGuest(removing.folio);
      setGuests(previous => previous.filter(row => row.folio !== removing.folio));
      setRemoving(null); setNotice("Invitado eliminado. Se conservaron sus respuestas anteriores.");
    } catch { setError("No se pudo eliminar el invitado. Revisa la conexión y las reglas de Firestore."); }
    finally { setBusy(false); }
  }
  async function refresh() {
    setBusy(true); setError("");
    try { setGuests(await listGuests()); }
    catch { setError("No se pudieron cargar los invitados. Revisa la conexión y las reglas de Firestore."); }
    finally { setBusy(false); }
  }
  useEffect(() => { void refresh(); }, []);
  async function save() {
    setBusy(true); setError(""); setNotice("");
    let saved = 0;
    try {
      await importGuests(preview, count => { saved = count; setNotice(`Guardados ${count} de ${preview.length} invitados…`); });
      setPreview([]);
      setNotice(`Se guardaron ${preview.length} invitados. Las confirmaciones anteriores se conservaron.`);
      setGuests(await listGuests());
    } catch {
      setError(`No se completó la operación. Se guardaron ${saved} invitados; puedes volver a importar el archivo para completar o actualizar los datos.`);
    } finally { setBusy(false); }
  }
  const filtered = guests.filter(row => [row.folio, row.name, row.phone ?? "", row.table].some(value => value.toLocaleLowerCase("es").includes(search.toLocaleLowerCase("es"))));
  const pages = Math.max(1, Math.ceil(filtered.length / 25));
  const currentPage = Math.min(page, pages - 1);
  const visible = preview.length ? preview.slice(0, 100) : filtered.slice(currentPage * 25, currentPage * 25 + 25);
  const locked = busy || !!editing || !!removing;
  return <section className="admin-guests" aria-labelledby="guests-title">
    <h2 id="guests-title">Base de invitados</h2>
    <p>Importa la primera hoja de un Excel .xlsx con las columnas Folio, Nombre, Adultos, Niños y Mesa. Puedes añadir la columna opcional Teléfono. Mesa puede quedar vacía. Usa formato de texto para conservar ceros iniciales del folio.</p>
    <p>Se agregarán o actualizarán los invitados por folio. No se eliminan otros invitados ni sus confirmaciones.</p>
    <div className="admin-actions">
      <button className="button button-outline" disabled={locked} onClick={() => { void downloadGuestTemplate().catch(() => setError("No se pudo descargar la plantilla.")); }}>Descargar plantilla Excel</button>
      <button className="button button-outline" disabled={locked} onClick={() => void refresh()}>Actualizar invitados</button>
    </div>
    <label className="admin-file">Seleccionar Excel
      <input type="file" accept=".xlsx" disabled={locked} onChange={async event => {
        const file = event.target.files?.[0]; event.target.value = "";
        setPreview([]); setError(""); setNotice("");
        if (!file) return;
        setBusy(true);
        try { setPreview(await readGuestExcel(file)); }
        catch (error) { setError(error instanceof Error ? error.message : "No se pudo leer el archivo Excel."); }
        finally { setBusy(false); }
      }} />
    </label>
    {error && <p className="rsvp-error" role="alert">{error}</p>}
    {notice && <p role="status">{notice}</p>}
    {busy && <p role="status">Procesando invitados…</p>}
    {preview.length > 0 && <div>
      <p>Vista previa: {preview.length} invitados válidos; {preview.filter(row => guests.some(guest => guest.folio === row.folio)).length} folios ya existen en la lista cargada.</p>
      <div className="admin-actions">
        <button className="button" disabled={locked} onClick={() => void save()}>Guardar {preview.length} invitados en la base de datos</button>
        <button className="button button-outline" disabled={locked} onClick={() => setPreview([])}>Cancelar importación</button>
      </div>
    </div>}
    {editing && <form className="admin-guest-editor" onSubmit={saveEdit}>
      <h3>Editar invitado · {editing.folio}</h3>
      <p>El folio se conserva para mantener su enlace personalizado.</p>
      <fieldset disabled={busy}>
        <label>Nombre<input required maxLength={200} value={editing.name} onChange={event => setEditing({ ...editing, name: event.target.value })} /></label>
        <label>Teléfono / WhatsApp<input type="tel" autoComplete="tel" placeholder="4771234567 o +52 4771234567" value={editing.phone ?? ""} onChange={event => setEditing({ ...editing, phone: event.target.value })} /></label>
        <label>Adultos<input type="number" required min={0} max={100} step={1} value={Number.isNaN(editing.adults) ? "" : editing.adults} onChange={event => setEditing({ ...editing, adults: event.target.valueAsNumber })} /></label>
        <label>Niños<input type="number" required min={0} max={100} step={1} value={Number.isNaN(editing.children) ? "" : editing.children} onChange={event => setEditing({ ...editing, children: event.target.valueAsNumber })} /></label>
        <label>Mesa<input maxLength={100} value={editing.table} onChange={event => setEditing({ ...editing, table: event.target.value })} /></label>
      </fieldset>
      <div className="admin-actions">
        <button className="button" disabled={busy}>Guardar cambios</button>
        <button type="button" className="button button-outline" disabled={busy} onClick={() => setEditing(null)}>Cancelar</button>
      </div>
    </form>}
    {removing && <div className="admin-delete-confirm" role="alert">
      <p>¿Eliminar a <strong>{removing.name}</strong> ({removing.folio})? Su enlace dejará de encontrar la invitación. Las respuestas RSVP anteriores se conservan.</p>
      <div className="admin-actions">
        <button className="button" disabled={busy} onClick={() => void confirmDelete()}>Sí, eliminar invitado</button>
        <button className="button button-outline" disabled={busy} onClick={() => setRemoving(null)}>Cancelar</button>
      </div>
    </div>}
    {!preview.length && <label className="admin-file">Buscar por nombre, folio, teléfono o mesa
      <input type="search" value={search} onChange={event => { setSearch(event.target.value); setPage(0); }} />
    </label>}
    <p>{preview.length ? "Vista previa del archivo" : guests.length + " invitados en la base de datos · " + filtered.length + " resultados"}{preview.length > 100 ? " · Mostrando los primeros 100" : ""}</p>
    {!!visible.length && <div className="admin-table guest-table"><table>
      <thead><tr>{["Folio", "Nombre", "Teléfono", "Adultos", "Niños", "Mesa", ...(!preview.length ? ["Acciones"] : [])].map(title => <th key={title} scope="col">{title}</th>)}</tr></thead>
      <tbody>{visible.map(row => <tr key={row.folio}>
        <td><span className="guest-folio">{row.folio}</span></td><td className="guest-name-cell">{row.name}</td><td className={row.phone ? "guest-phone-cell" : "guest-muted-cell"}>{row.phone || "Sin teléfono"}</td><td className="guest-count-cell">{row.adults}</td><td className="guest-count-cell">{row.children}</td><td><span className={row.table ? "guest-table-badge" : "guest-muted-cell"}>{row.table || "Sin asignar"}</span></td>
        {!preview.length && <td className="guest-actions-cell">
          <GuestActionsMenu guest={row} disabled={locked}
            onEdit={() => { setEditing({ ...row }); setError(""); setNotice(""); }}
            onDelete={() => { setRemoving(row); setError(""); setNotice(""); }}
            onCopy={() => {
              void navigator.clipboard.writeText(invitationLink(row.folio))
                .then(() => setNotice("Enlace personalizado copiado."))
                .catch(() => setError("No se pudo copiar el enlace. Usa HTTPS o localhost."));
            }} />
        </td>}
      </tr>)}</tbody>
    </table></div>}
    {!preview.length && !visible.length && !busy && <p>No hay invitados que coincidan con la búsqueda.</p>}
    {!preview.length && pages > 1 && <nav className="admin-actions" aria-label="Páginas de invitados">
      <button className="button button-outline" disabled={currentPage === 0} onClick={() => setPage(currentPage - 1)}>Anterior</button>
      <span>Página {currentPage + 1} de {pages}</span>
      <button className="button button-outline" disabled={currentPage === pages - 1} onClick={() => setPage(currentPage + 1)}>Siguiente</button>
    </nav>}
    <p className="admin-send-hint">WhatsApp prepara el mensaje y el enlace con su folio; tú revisas y envías. Sin teléfono guardado puedes elegir el contacto. Los números mexicanos de 10 dígitos usan la clave 52; para otros países incluye su clave internacional.</p>
  </section>;
}
