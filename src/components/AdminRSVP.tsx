import { AdminGuests } from "./AdminGuests";
import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  browserSessionPersistence,
  setPersistence,
} from "firebase/auth";
import {
  collection,
  doc,
  getDoc,
  getDocs,
  runTransaction,
  Timestamp,
} from "firebase/firestore";
import { auth, db } from "../database/firebase";
import { generateDigitalPass } from "../helpers/digitalPass";
import { wedding } from "../data";

type Response = {
  id: string;
  folio: string;
  guestName: string;
  attendance: "yes" | "no";
  adults: number;
  children: number;
  createdAt?: Timestamp;
};
const dateLabel = (value?: Timestamp) =>
  value instanceof Timestamp
    ? value
        .toDate()
        .toLocaleString("es-MX", { timeZone: "America/Mexico_City" })
    : "";
function whatsappPassMessage(row: Response) {
  return [
    `💜¡Hola, ${row.guestName}!💜`,
    `¡Gracias por confirmar! Con mucho cariño queremos compartirte tu *Pase Digital* para nuestra boda 💍✨`,
    `👰🤵 *Lolis & Jose*`,
    `📅 *09 de octubre de 2027*`,
    `🎟️ Este es tu pase de entrada válido únicamente para  *${row.adults} ${row.adults === 1 ? "adulto" : "adultos"}${row.children > 0 ? ` y ${row.children} ${row.children === 1 ? "menor" : "menores"}` : ""}.*`,
    `Contamos cada lugar con mucho cariño. ¡Gracias por ayudarnos respetando el número de invitados!`,
    `🔖 Folio: ${row.folio}`,
    `📅 ${wedding.dateLabel}`,
    `📍 Recepción: *${wedding.venue}*`,
    `🕕 *${wedding.receptionTime}*`,
    `🗺️ Cómo llegar: ${wedding.receptionMapUrl}`,
    `📱 Guarda la imagen de tu pase y preséntala en la entrada.`,
    `Será un día muy especial y no sería lo mismo sin ti 🤍🌿`,
    `¡Gracias por acompañarnos!`,
    `¡Te esperamos ese día para celebrar juntos! 🥂🌸`,
    `Con cariño, ${wedding.bride} y ${wedding.groom} 🤍`,
  ].join("\n");
}
function whatsappPassLink(row: Response) {
  return `https://api.whatsapp.com/send?text=${encodeURIComponent(whatsappPassMessage(row))}`;
}
const csvCell = (value: unknown) => {
  const text = String(value ?? "");
  return `"${(/^[\s]*[=+@-]/.test(text) ? "'" + text : text).replace(/"/g, '""')}"`;
};

export function AdminRSVP() {
  const [access, setAccess] = useState<
    "checking" | "login" | "denied" | "admin"
  >("checking");
  const [email, setEmail] = useState("lolis.ev49@gmail.com");
  const [password, setPassword] = useState("");
  const [rows, setRows] = useState<Response[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  async function copyPassMessage(row: Response) {
    setError("");
    try {
      await navigator.clipboard.writeText(whatsappPassMessage(row));
      setNotice(
        "Mensaje copiado con emojis. Pégalo en WhatsApp y adjunta el pase PNG.",
      );
    } catch {
      setError(
        "No se pudo copiar el mensaje. Usa esta opción desde HTTPS o localhost.",
      );
    }
  }
  const [pass, setPass] = useState<{
    url: string;
    folio: string;
    name: string;
  } | null>(null);
  const passDialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (!pass) return;
    passDialog.current?.showModal();
    return () => {
      URL.revokeObjectURL(pass.url);
    };
  }, [pass]);
  useEffect(() => {
    if (access !== "admin") setPass(null);
  }, [access]);

  async function createPass(row: Response) {
    if (access !== "admin" || row.attendance !== "yes") return;
    setBusy(true);
    setError("");
    const user = auth.currentUser;
    try {
      const image = await generateDigitalPass(row);
      if (!user || auth.currentUser?.uid !== user.uid) return;
      setPass({
        url: URL.createObjectURL(image),
        folio: row.folio,
        name: row.guestName,
      });
    } catch {
      setError(
        "No se pudo generar el pase. Revisa los datos de esta respuesta e intenta nuevamente.",
      );
    } finally {
      setBusy(false);
    }
  }

  useEffect(() => {
    let version = 0;
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      const current = ++version;
      setRows([]);
      setError("");
      setAccess("checking");
      if (!user) {
        setAccess("login");
        return;
      }
      try {
        const allowed = (await getDoc(doc(db, "admins", user.uid))).exists();
        if (current === version) setAccess(allowed ? "admin" : "denied");
      } catch {
        if (current === version) {
          setAccess("denied");
          setError(
            "No se pudo verificar el acceso. Revisa las reglas de Firebase.",
          );
        }
      }
    });
    return () => {
      ++version;
      unsubscribe();
    };
  }, []);

  async function load() {
    setBusy(true);
    setError("");
    setNotice("");
    try {
      const snapshot = await getDocs(collection(db, "rsvps"));
      if (!auth.currentUser) return;
      const responses = snapshot.docs.map(
        (item) => ({ ...item.data(), id: item.id }) as Response,
      );
      const unique = new Map<string, Response>();
      for (const row of responses) {
        const previous = unique.get(row.folio);
        if (!previous || row.id === row.folio) unique.set(row.folio, row);
      }
      setRows(
        [...unique.values()].sort((a, b) =>
          a.guestName.localeCompare(b.guestName, "es"),
        ),
      );
    } catch {
      setRows([]);
      setError(
        "No se pudieron cargar las respuestas. Verifica tu conexión y los permisos de Firestore.",
      );
    } finally {
      setBusy(false);
    }
  }

  useEffect(() => {
    if (access === "admin") void load();
  }, [access]);

  async function login(event: FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      await setPersistence(auth, browserSessionPersistence);
      await signInWithEmailAndPassword(auth, email.trim(), password);
      setPassword("");
    } catch {
      setError(
        "No se pudo iniciar sesión. Revisa tus datos y que Email/Password esté habilitado en Firebase.",
      );
    } finally {
      setBusy(false);
    }
  }

  async function migrate() {
    setBusy(true);
    setError("");
    setNotice("");
    try {
      const snapshot = await getDocs(collection(db, "rsvps"));
      const legacy = snapshot.docs.filter(
        (item) => item.id !== item.data().folio,
      );
      for (const item of legacy) {
        const data = item.data();
        if (
          typeof data.folio !== "string" ||
          !data.folio ||
          data.folio.includes("/")
        )
          throw new Error("Invalid folio");
        await runTransaction(db, async (transaction) => {
          const target = doc(db, "rsvps", data.folio);
          const status = doc(db, "rsvpStatus", data.folio);
          const existing = await transaction.get(target);
          const existingStatus = await transaction.get(status);
          if (!existing.exists()) transaction.set(target, data);
          if (!existingStatus.exists())
            transaction.set(status, {
              attendance: existing.exists()
                ? existing.data().attendance
                : data.attendance,
            });
        });
      }
      for (const item of snapshot.docs.filter(
        (item) => item.id === item.data().folio,
      )) {
        await runTransaction(db, async (transaction) => {
          const status = doc(db, "rsvpStatus", item.id);
          if (!(await transaction.get(status)).exists())
            transaction.set(status, { attendance: item.data().attendance });
        });
      }
      await load();
      setNotice(
        "Respuestas anteriores adaptadas. Se conservaron los registros originales.",
      );
    } catch {
      setError(
        "No se terminó la adaptación. Puedes volver a intentarlo sin borrar respuestas.",
      );
    } finally {
      setBusy(false);
    }
  }

  function download() {
    const content = [
      [
        "Folio",
        "Nombre",
        "Respuesta",
        "Adultos",
        "Niños",
        "Fecha (Ciudad de México)",
      ],
      ...rows.map((row) => [
        row.folio,
        row.guestName,
        row.attendance === "yes" ? "Asiste" : "No asiste",
        row.adults,
        row.children,
        dateLabel(row.createdAt),
      ]),
    ]
      .map((row) => row.map(csvCell).join(","))
      .join("\r\n");
    const url = URL.createObjectURL(
      new Blob(["\uFEFF", content], { type: "text/csv;charset=utf-8" }),
    );
    const link = document.createElement("a");
    link.href = url;
    link.download = "respuestas-rsvp.csv";
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  const attending = rows.filter((row) => row.attendance === "yes");
  const passResponse = pass
    ? rows.find((row) => row.folio === pass.folio)
    : undefined;
  return (
    <main className="admin-page">
      <div className="admin-panel">
        <p className="eyebrow">Lolis & José · Administración</p>
        <h1>Respuestas RSVP</h1>
        {access === "checking" && <p role="status">Verificando acceso…</p>}
        {access === "login" && (
          <form onSubmit={login} className="admin-login">
            <label>
              Correo
              <input
                type="email"
                autoComplete="username"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
              />
            </label>
            <label>
              Contraseña
              <input
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(event) => setPassword(event.target.value)}
              />
            </label>
            <button className="button" disabled={busy}>
              {busy ? "Entrando…" : "Entrar"}
            </button>
          </form>
        )}
        {access === "denied" && (
          <p>Esta cuenta no tiene acceso a la administración.</p>
        )}
        {error && (
          <p role="alert" className="rsvp-error">
            {error}
          </p>
        )}
        {notice && <p role="status">{notice}</p>}
        {access === "admin" && (
          <>
            <AdminGuests />
            <h2>Respuestas de asistencia</h2>
            <p>
              {rows.length} respuestas · {attending.length} confirmaciones ·{" "}
              {rows.length - attending.length} no asistirán
            </p>
            <p>
              Personas confirmadas:{" "}
              {attending.reduce((sum, row) => sum + row.adults, 0)} adultos y{" "}
              {attending.reduce((sum, row) => sum + row.children, 0)} niños.
            </p>
            <div className="admin-actions">
              <button
                className="button"
                onClick={download}
                disabled={busy || !rows.length}
              >
                Descargar CSV
              </button>
              <button
                className="button button-outline"
                onClick={load}
                disabled={busy}
              >
                Actualizar
              </button>
              {/* <button
                className="button button-outline"
                onClick={migrate}
                disabled={busy}
              >
                Adaptar respuestas anteriores
              </button> */}
            </div>
            {busy && <p role="status">Procesando…</p>}
            {!busy && !error && !rows.length && <p>Aún no hay respuestas.</p>}
            {!!rows.length && (
              <div className="admin-table">
                <table>
                  <thead>
                    <tr>
                      {[
                        "Folio",
                        "Nombre",
                        "Respuesta",
                        "Adultos",
                        "Niños",
                        "Fecha",
                        "Pase digital",
                        "WhatsApp",
                      ].map((title) => (
                        <th key={title} scope="col">
                          {title}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((row) => (
                      <tr key={row.folio}>
                        <td>{row.folio}</td>
                        <td>{row.guestName}</td>
                        <td>
                          {row.attendance === "yes" ? "Asiste" : "No asiste"}
                        </td>
                        <td>{row.adults}</td>
                        <td>{row.children}</td>
                        <td>{dateLabel(row.createdAt)}</td>
                        <td>
                          {row.attendance === "yes" ? (
                            <button
                              className="button button-outline"
                              disabled={busy}
                              onClick={() => {
                                void createPass(row);
                              }}
                              aria-label={`Generar pase para ${row.guestName}`}
                            >
                              Generar pase
                            </button>
                          ) : (
                            "—"
                          )}
                        </td>
                        <td>
                          {row.attendance === "yes" ? (
                            <a
                              className="button button-outline admin-whatsapp"
                              href={whatsappPassLink(row)}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`Abrir mensaje de WhatsApp para ${row.guestName}`}
                            >
                              💬 WhatsApp
                            </a>
                          ) : (
                            "—"
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            {!!attending.length && (
              <p className="admin-send-hint">
                Para enviar un pase: genera y descarga el PNG, abre WhatsApp,
                elige el contacto y adjunta la imagen al mensaje preparado.
              </p>
            )}
          </>
        )}
        {(access === "admin" || access === "denied") && (
          <button
            className="button button-outline"
            disabled={busy}
            onClick={() => {
              void signOut(auth).catch(() =>
                setError("No se pudo cerrar sesión. Intenta nuevamente."),
              );
            }}
          >
            Cerrar sesión
          </button>
        )}
        <p>
          <a href={window.location.pathname}>Volver a la invitación</a>
        </p>
        {access === "admin" && pass && (
          <dialog
            ref={passDialog}
            className="pass-dialog"
            aria-labelledby="pass-title"
            onCancel={() => setPass(null)}
          >
            <div className="pass-dialog-header">
              <h2 id="pass-title">Pase de {pass.name}</h2>
              <button type="button" className="pass-dialog-close" onClick={() => setPass(null)} aria-label="Cerrar vista previa del pase" title="Cerrar">
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" /></svg>
              </button>
            </div>
            <img
              src={pass.url}
              alt={`Pase digital de ${pass.name}, folio ${pass.folio}`}
            />
            <div className="admin-actions pass-dialog-actions">
              <a
                className="button"
                href={pass.url}
                download={`pase-${pass.folio.replace(/[^a-zA-Z0-9_-]/g, "_")}.png`}
              >
                Descargar PNG
              </a>
              {passResponse && (
                <a
                  className="button button-outline"
                  href={whatsappPassLink(passResponse)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  💬 Abrir WhatsApp
                </a>
              )}
              {passResponse && (
                <button
                  className="button button-outline"
                  onClick={() => {
                    void copyPassMessage(passResponse);
                  }}
                >
                  Copiar mensaje
                </button>
              )}
              <button
                className="button button-outline"
                onClick={() => setPass(null)}
              >
                Cerrar
              </button>
            </div>
            <p className="admin-send-hint">
              Descarga el PNG y adjúntalo en WhatsApp. El enlace prepara el
              mensaje; tú eliges el contacto y lo envías.
            </p>
            {notice && <p role="status">{notice}</p>}
            {error && (
              <p role="alert" className="rsvp-error">
                {error}
              </p>
            )}
          </dialog>
        )}
      </div>
    </main>
  );
}
