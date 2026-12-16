import { useEffect, useMemo, useRef, useState } from "react";
import { wedding, type Guest } from "./data";
import { getGuest } from "./database/guests";
import { Reveal } from "./components/Reveal";
import { Countdown } from "./components/countDown";
import { Gallery } from "./components/Gallery";
import { DressCodeIcon } from "./components/DressCodeIcon";
import { PhotoGallery } from "./components/PhotoGallery";
import { AddToCalendar } from "./components/AddToCalendar";
import { getExistingRSVP, saveRSVP } from "./functions/RSVP";
import { DetailIcon, ProgramIcon } from "./components/Iconos";
import { FloatingPetals } from "./components/FloatingPetals";
import { BotanicalSprig } from "./components/BotanicalSprig";
import { SectionDivider } from "./components/SectionDivide";
import { OrnamentDivider } from "./components/OrnamentDivider";
import { PaperDefs, PaperFlowers } from "./components/PaperDefs";
import { publicAsset } from "./helpers/publicAsset";

function getFolio() {
  return (
    new URLSearchParams(window.location.search)
      .get("folio")
      ?.trim()
      .toUpperCase() ?? ""
  );
}

function formatNumber(value: number) {
  return String(value).padStart(2, "0");
}

function formatGuestCapacity(adults: number, children: number) {
  return [
    adults > 0 && `${adults} ${adults === 1 ? "adulto" : "adultos"}`,
    children > 0 && `${children} ${children === 1 ? "niño" : "niños"}`,
  ]
    .filter(Boolean)
    .join(" y ");
}

function GuestCapacity({
  adults,
  children,
}: {
  adults: number;
  children: number;
}) {
  return (
    <span className="guest-capacity">
      {adults > 0 && (
        <span className="guest-capacity-item">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="6" r="3" />
            <path d="M6.5 21v-3.5a5.5 5.5 0 0 1 11 0V21M12 9v7" />
          </svg>
          {adults} {adults === 1 ? "adulto" : "adultos"}
        </span>
      )}
      {children > 0 && (
        <span className="guest-capacity-item">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="7" r="2.5" />
            <path d="M8.5 21v-3a3.5 3.5 0 0 1 7 0v3M12 10v5" />
          </svg>
          {children} {children === 1 ? "menor" : "menores"}
        </span>
      )}
    </span>
  );
}

function LocationLink({ href }: { href: string }) {
  return (
    <a className="location-link" href={href} target="_blank" rel="noreferrer">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 21s7-5.2 7-12a7 7 0 1 0-14 0c0 6.8 7 12 7 12Z" />
        <circle cx="12" cy="9" r="2.35" />
      </svg>
      Ver ubicación
    </a>
  );
}

function App() {
  //SECCION DE RSVP
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(false);
  const [existingRSVP, setExistingRSVP] =
    useState<Awaited<ReturnType<typeof getExistingRSVP>>>(null);
  const [checkingRSVP, setCheckingRSVP] = useState(true);
  const [selectedAdults, setSelectedAdults] = useState(0);
  const [selectedChildren, setSelectedChildren] = useState(0);

  const handleAttendance = async (value: "yes" | "no") => {
    if (!guest) return;
    setSubmitting(true);
    setSubmitError(false);

    // Revalida justo antes de guardar, por si confirmó en otra pestaña mientras tanto
    let alreadyExists;
    try { alreadyExists = await getExistingRSVP(folio); }
    catch { setSubmitError(true); setSubmitting(false); return; }
    if (alreadyExists) {
      setExistingRSVP(alreadyExists);
      setSubmitting(false);
      return;
    }

    const result = await saveRSVP({
      folio,
      guestName: guest.name,
      attendance: value,
      adults: value === "yes" ? selectedAdults : 0,
      children: value === "yes" ? selectedChildren : 0,
    });

    setSubmitting(false);
    if (result.success) {
      setAttendance(value);
    } else {
      setSubmitError(true);
    }
  };

  const folio = getFolio();
  const [guest, setGuest] = useState<Guest | null>(null);
  const [loadingGuest, setLoadingGuest] = useState(!!folio);
  const [guestError, setGuestError] = useState(false);
  const folioInvalido = folio !== "" && !loadingGuest && !guestError && !guest;
  useEffect(() => {
    let active = true;
    if (!folio) return;
    setLoadingGuest(true);
    getGuest(folio).then(value => {
      if (!active) return;
      setGuest(value);
      if (value) {
        setSelectedAdults(value.adults);
        setSelectedChildren(value.children);
      }
    })
      .catch(() => { if (active) setGuestError(true); })
      .finally(() => { if (active) setLoadingGuest(false); });
    return () => { active = false; };
  }, [folio]);

  //const [opened, setOpened] = useState(false);
  const [stage, setStage] = useState<"closed" | "opening" | "open">("closed");
  const opened = stage !== "closed"; // tus {opened && ...} siguen funcionando

  const handleOpen = () => {
    if (stage !== "closed") return;
    void musicRef.current?.play().catch(() => setMusicPlaying(false));
    setStage("opening");
    window.setTimeout(() => setStage("open"), 3000);
  };

  const [rsvpOpen, setRsvpOpen] = useState(false);
  const [attendance, setAttendance] = useState<"yes" | "no" | null>(null);
  // const [countdown, setCountdown] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [musicPlaying, setMusicPlaying] = useState(false);
  const musicRef = useRef<HTMLAudioElement>(null);

  const toggleMusic = async () => {
    const player = musicRef.current;
    if (!player) return;

    if (player.paused) {
      try {
        await player.play();
        setMusicPlaying(true);
      } catch {
        setMusicPlaying(false);
      }
    } else {
      player.pause();
      setMusicPlaying(false);
    }
  };

  useEffect(() => {
    if (!guest) {
      setCheckingRSVP(false);
      return;
    }
    setCheckingRSVP(true);
    getExistingRSVP(folio).then((result) => {
      setExistingRSVP(result);
      setCheckingRSVP(false);
    }).catch(() => { setGuestError(true); setCheckingRSVP(false); });
  }, [folio, guest]);

  return (
    <main className={`stage-${stage}`}>
      <PaperDefs />
      <audio
        ref={musicRef}
        preload="metadata"
        onPlay={() => setMusicPlaying(true)}
        onPause={() => setMusicPlaying(false)}
        onEnded={() => setMusicPlaying(false)}
      >
        <source src={wedding.musicUrl} type="audio/mpeg" />
      </audio>
      {stage !== "open" && (
        <section
          className={`cover envelope-cover ${stage === "opening" ? "is-opening" : ""}`}
        >
          <FloatingPetals count={15} />
          <BotanicalSprig className="cover-sprig cover-sprig-left" />
          <BotanicalSprig className="cover-sprig cover-sprig-right" />

          <div className="envelope-scene">
            <p className="eyebrow">Una historia que continúa</p>

            <button
              className="envelope"
              onClick={handleOpen}
              aria-label="Abrir invitación"
            >
              <span className="envelope-back" />
              <span className="envelope-card">
                <small>¡Nos casamos!</small>
                <svg className="envelope-card-heart" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 21s-9-5.5-9-12a5 5 0 0 1 9-3 5 5 0 0 1 9 3c0 6.5-9 12-9 12Z" />
                </svg>
                <strong>
                  {wedding.bride}
                  <i>&amp;</i>
                  {wedding.groom}
                </strong>
                <em>{wedding.dateLabel}</em>
              </span>
              <span className="envelope-front" />
              <span className="envelope-flap" />
              <span className="envelope-seal">L&amp;J</span>
            </button>

            {guest && (
              <p className="envelope-to">
                Para: <strong>{guest.name}</strong>
              </p>
            )}
            <p className="envelope-hint">Toca el sobre para abrir</p>
          </div>
        </section>
      )}

      {opened && (
        <>
          <div className="scroll-progress" aria-hidden="true" />
          <nav className="nav">
            <a href="#inicio" className="nav-brand">
              L & J
            </a>
            <div className="nav-links">
              <a href="#historia">Historia</a>
              <a href="#evento">El gran día</a>
              <a href="#rsvp">Confirmación</a>
              <a href="#galeria">Galería</a>
            </div>
          </nav>
          {!guest && (
            <div className="folio-banner">
              No encontramos tu invitación. Desliza hasta el final para más
              información, o contáctanos directamente.
            </div>
          )}

          <section id="inicio" className="hero section">
            <PaperFlowers className="paper-flowers--top" />
            <Reveal>
              <div className="hero-copy">
                <p className="eyebrow">Con mucha alegría</p>
                <h1>
                  {wedding.bride}
                  <br />
                  <em>&</em>
                  <br />
                  {wedding.groom}
                </h1>
                <p className="hero-text">
                  Tenemos el corazón lleno de ilusión y queremos compartir
                  contigo uno de los días más importantes de nuestra historia.
                </p>
                {guest && (
                  <div className="guest-card">
                    <span>Preparamos esta invitación especialmente</span>
                    <strong>{guest.name}</strong>
                    {/* <p><strong><GuestCapacity adults={guest.adults} children={guest.children} /></strong></p> */}
                    <span>Con mucho cariño te hemos reservado lugar para</span>
                    <strong>
                      <small className="guest-pass-details">
                        <GuestCapacity
                          adults={guest.adults}
                          children={guest.children}
                        />{" "}
                      </small>
                    </strong>
                  </div>
                )}
              </div>
            </Reveal>

            <PhotoGallery
              className="hero-couple-photo"
              src={publicAsset("/img/novios1.jpg")}
              alt={`${wedding.bride} y ${wedding.groom}`}
              priority
              shape="organic"
            />
          </section>
          <SectionDivider />

          <section id="historia" className="section story">
            <BotanicalSprig className="story-sprig" />
            <Reveal>
              <div className="section-heading">
                <p className="eyebrow olive-text">Nuestra historia</p>
                <h2 className="centered">
                  Y así comienza
                  <br />
                  <em>un nuevo capítulo</em>
                </h2>
              </div>
            </Reveal>
            <Reveal delay={2}>
              <div className="story-grid">
                <div className="photo-placeholder tall">
                  <PhotoGallery
                    className="photo-placeholder tall"
                    src={publicAsset("/img/novios2.jpg")}
                    alt={`${wedding.bride} y ${wedding.groom} compartiendo un momento especial`}
                    priority
                    shape="torn"
                  />
                  {/* <img
                    src={publicAsset("/img/novios2.jpg")}
                    alt={`${wedding.bride} y ${wedding.groom} compartiendo un momento especial`}
                  /> */}
                </div>
                <div className="story-copy">
                  <p>
                    Después de tantos momentos, aprendizajes, risas y sueños
                    compartidos, llegó el momento de celebrar nuestro siguiente
                    gran paso.
                  </p>
                  <p>
                    Queremos que este día esté rodeado de las personas que
                    queremos, de flores, música, abrazos y muchos recuerdos que
                    guardar para siempre.
                  </p>
                  <div className="initials">
                    L <span>&</span> J
                  </div>
                </div>
              </div>
            </Reveal>
          </section>

          {/* seccion de padres y padrinos */}
          <Reveal delay={2} variant="zoom">
            <section className="section parents-section">
              <BotanicalSprig className="family-sprig family-sprig-left" />
              <BotanicalSprig className="family-sprig family-sprig-right" />
              <div className="section-heading centered">
                <p className="eyebrow olive-text">Con la bendición de</p>
                <h2>
                  Nuestros <em>padres</em>
                </h2>
                <OrnamentDivider />
              </div>
              <div className="parents-grid">
                <article className="parents-card arch-card">
                  <div className="arch-icon">
                    <DetailIcon type="parents" />
                  </div>
                  <p className="eyebrow">Padres de la novia</p>
                  <h3 className="script-names">
                    {wedding.brideParents[0]} <span>&amp;</span>{" "}
                    {wedding.brideParents[1]}
                  </h3>
                </article>
                <article className="parents-card arch-card">
                  <div className="arch-icon">
                    <DetailIcon type="parents" />
                  </div>
                  <p className="eyebrow">Padres del novio</p>
                  <h3 className="script-names">
                    {wedding.groomParents[0]} <span>&amp;</span>{" "}
                    {wedding.groomParents[1]}
                  </h3>
                </article>
              </div>
            </section>
          </Reveal>
          <Reveal delay={2} variant="zoom">
            <section className="section sponsors-section">
              <BotanicalSprig className="family-sprig family-sprig-left" />
              <BotanicalSprig className="family-sprig family-sprig-right" />
              <div className="section-heading centered">
                <p className="eyebrow olive-text">Y con el cariño de</p>
                <h2>
                  Nuestros <em>padrinos</em>
                </h2>
                <OrnamentDivider />
              </div>
              <div className="sponsors-grid">
                {wedding.padrinos.map((padrino) => (
                  <article
                    className="sponsor-card arch-card"
                    key={padrino.role}
                  >
                    <div className="arch-icon">
                      <DetailIcon type="church" />
                    </div>
                    <p className="eyebrow">{padrino.role}</p>
                    <h3 className="script-names">
                      {padrino.names[0]} <span>&amp;</span> {padrino.names[1]}
                    </h3>
                  </article>
                ))}
              </div>
            </section>
          </Reveal>

          <section id="galeria" className="section gallery-section">
            <div className="section-heading centered">
              <p className="eyebrow olive-text">Momentos</p>
              <h2>
                Nuestra <em>galería</em>
              </h2>
            </div>
            <Gallery />
          </section>

          <Reveal>
            <section className="section verse-section">
              <BotanicalSprig className="verse-sprig verse-sprig-left" />
              <BotanicalSprig className="verse-sprig verse-sprig-right" />
              <div className="verse-content">
                <span className="verse-mark" aria-hidden="true">
                  "
                </span>
                <p className="verse-text">
                  A donde tú vayas, yo iré; y donde tú vivas, yo viviré. Tu
                  pueblo será mi pueblo, y tu Dios será mi Dios.
                </p>
                <p className="verse-reference">Rut 1:16</p>
              </div>
            </section>
          </Reveal>

          <section id="evento" className="section event-section">
            <Reveal>
              <div className="section-heading centered">
                <p className="eyebrow olive-text">Reserva la fecha</p>
                <h2>El gran día</h2>
                <p>{wedding.dateLabel}</p>
              </div>
            </Reveal>

            <Countdown targetDateISO={wedding.dateISO} />
            <div className="calendar-cta">
              <AddToCalendar />
            </div>

            <Reveal>
              <PhotoGallery
                src={publicAsset("/img/novios7.jpg")}
                alt={`${wedding.bride} y ${wedding.groom}`}
                shape="oval"
              />
            </Reveal>

            <div className="events-grid">
              <Reveal delay={1}>
                <article className="event-card">
                  <span className="event-number">01</span>
                  <div className="event-icon-frame">
                    <DetailIcon type="ceremony" />
                  </div>
                  <p className="eyebrow">Ceremonia Religiosa</p>
                  <h3>{wedding.ceremonyTime}</h3>
                  <div className="event-divider" aria-hidden="true">
                    <BotanicalSprig className="event-divider-sprig" />
                  </div>
                  <p className="event-venue">{wedding.templo}</p>
                  <small>{wedding.ciudadTemplo}</small>
                  <LocationLink href={wedding.ceremonyMapUrl} />
                </article>
              </Reveal>

              <Reveal delay={2}>
                <article className="event-card featured">
                  <span className="event-number">02</span>
                  <div className="event-icon-frame">
                    <DetailIcon type="reception" />
                  </div>
                  <p className="eyebrow">Recepción</p>
                  <h3>{wedding.receptionTime}</h3>
                  <div className="event-divider" aria-hidden="true">
                    <BotanicalSprig className="event-divider-sprig" />
                  </div>
                  <p className="event-venue">
                    {/* Cena · Brindis · Música · Celebración */}
                    {wedding.venue}
                  </p>
                  {/* <small>{wedding.venue}</small> */}
                  <small>{wedding.city}</small>
                  <LocationLink href={wedding.receptionMapUrl} />
                </article>
              </Reveal>
            </div>
          </section>

          <section className="section timeline-section">
            <div className="section-heading">
              <p className="eyebrow olive-text">El programa</p>
              <h2>
                Un día para
                <br />
                <em>recordar</em>
              </h2>
            </div>
            <div className="timeline">
              {[
                [
                  "05:00 PM",
                  "Ceremonia",
                  "El momento en que comienza nuestra nueva historia.",
                ],
                [
                  "07:00 PM",
                  "Recepción",
                  "Brindemos por el amor y por todo lo que viene.",
                ],
                [
                  "08:00 PM",
                  "Cena",
                  "Compartamos una mesa, una charla y muchas sonrisas.",
                ],
                [
                  "09:30 PM",
                  "Brindis",
                  "Por ustedes, por nosotros y por este día.",
                ],
                ["10:00 PM", "¡A bailar!", "La pista es nuestra. 💃🏻"],
              ].map(([time, title, text], index) => (
                <Reveal variant={index % 2 === 0 ? "right" : "left"}>
                  <div
                    className={`timeline-row ${index % 2 === 0 ? "is-right" : "is-left"}`}
                    key={time}
                  >
                    <div className="timeline-content">
                      <time>{time}</time>
                      <h3>{title}</h3>
                      <p>{text}</p>
                    </div>
                    <div className="timeline-dot" aria-hidden="true">
                      ♥
                    </div>
                    <ProgramIcon
                      type={
                        (
                          [
                            "ceremony",
                            "reception",
                            "dinner",
                            "toast",
                            "dance",
                          ] as const
                        )[index]
                      }
                    />
                  </div>
                </Reveal>
              ))}
            </div>
          </section>

          <section className="section details-grid">
            <Reveal>
              <article className="dress-code-card">
                <DressCodeIcon />
                <p className="eyebrow olive-text">Vestimenta</p>
                <h2>{wedding.dressCode}</h2>
                <p>
                  Queremos que se sientan cómodos, elegantes y listos para
                  celebrar con nosotros.
                </p>
              </article>
            </Reveal>
            <Reveal>
              <article className="centered">
                <div className="detail-icon-frame">
                  <DetailIcon type="gift" />
                </div>
                <p className="eyebrow olive-text">Regalos</p>
                <h2>Su presencia es nuestro mejor regalo</h2>
                <p>
                  Para nosotros lo más importante es celebrar juntos. Si deseas
                  tener un detalle adicional, puedes consultar nuestra mesa de
                  regalos.
                </p>
                <div className="gift-links">
                  <a
                    className="gift-link"
                    href={wedding.liverpoolGiftUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Liverpool <span>→</span>
                  </a>
                  <a
                    className="gift-link gift-link-outline"
                    href={wedding.amazonGiftUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Amazon <span>→</span>
                  </a>
                </div>

                <div className="envelope-note">
                  <DetailIcon type="envelope" />
                  <p>
                    Si prefieres apoyarnos de otra forma, habrá una lluvia de
                    sobres el día de la boda para quienes deseen contribuir con
                    nuestra luna de miel. Lo que decidas compartir lo
                    atesoraremos con todo cariño.
                  </p>
                </div>
              </article>
            </Reveal>
          </section>

          <section id="rsvp" className="section rsvp-section">
            <Reveal>
              <div className="rsvp-card">
                <BotanicalSprig className="rsvp-sprig rsvp-sprig-left" />
                <BotanicalSprig className="rsvp-sprig rsvp-sprig-right" />
                <p className="eyebrow">Queremos celebrarlo contigo</p>
                <h2>Confirma tu asistencia</h2>

                {loadingGuest || checkingRSVP ? (
                  <p>Cargando...</p>
                ) : guestError ? (
                  <p role="alert">No se pudo cargar tu invitación. Revisa tu conexión y vuelve a cargar la página.</p>
                ) : guest ? (
                  existingRSVP ? (
                    <div className="rsvp-already-confirmed">
                      <p className="rsvp-name">{guest.name}</p>
                      <p>
                        {existingRSVP.attendance === "yes"
                          ? "Ya confirmaste tu asistencia. ¡Nos vemos en la boda! 🤍"
                          : "Ya nos avisaste que no podrás acompañarnos. Sentiremos mucho no compartir este día contigo, pero agradecemos muchísimo que nos lo hagas saber."}
                      </p>
                      <small>
                        Si necesitas corregir tu respuesta, contáctanos
                        directamente.
                      </small>
                    </div>
                  ) : (
                    <>
                      <p className="rsvp-name">{guest.name}</p>
                      <p>
                        Tu pase es válido para{" "}
                        <strong>
                          <GuestCapacity
                            adults={guest.adults}
                            children={guest.children}
                          />
                        </strong>
                        .
                      </p>
                      <button
                        className="button"
                        onClick={() => setRsvpOpen(true)}
                      >
                        Confirmar asistencia
                      </button>
                    </>
                  )
                ) : folioInvalido ? (
                  <>
                    <div className="folio-error">
                      <span className="folio-error-icon" aria-hidden="true">
                        !
                      </span>
                      <p>
                        Lo sentimos, no encontramos una invitación válida para
                        este enlace.
                      </p>
                    </div>
                    <p>
                      Enviame un mensaje por WhatsApp y con gusto te hago llegar
                      el enlace correcto de tu invitación.{" "}
                    </p>
                    <div className="folio-help">
                      <a className="button button-outline" href={import.meta.env.BASE_URL}>
                        Intentar de nuevo
                      </a>
                    </div>
                  </>
                ) : (
                  <>
                    <p>
                      Lo sentimos, no encontramos una invitación válida para
                      este enlace
                    </p>
                    <div className="folio-help">
                      Enviame un mensaje por WhatsApp y con gusto te hago llegar
                      el enlace correcto de tu invitación.
                    </div>
                  </>
                )}
              </div>
            </Reveal>
          </section>

          {rsvpOpen && (
            <div className="modal-backdrop" onClick={() => setRsvpOpen(false)}>
              <div className="modal" onClick={(e) => e.stopPropagation()}>
                <button
                  className="modal-close"
                  onClick={() => setRsvpOpen(false)}
                >
                  ×
                </button>
                {!attendance ? (
                  <>
                    <p className="eyebrow">RSVP · {folio}</p>
                    <h2>¿Nos acompañas?</h2>
                    <p>{guest?.name}</p>
                    <div className="rsvp-counts">
                      <label>
                        Adultos
                        <select
                          value={selectedAdults}
                          onChange={event => setSelectedAdults(Number(event.target.value))}
                        >
                          {Array.from({ length: (guest?.adults ?? 0) + 1 }, (_, count) => (
                            <option key={count} value={count}>{count}</option>
                          ))}
                        </select>
                        <small>Máximo {guest?.adults ?? 0} {guest?.adults === 1 ? "adulto" : "adultos"}</small>
                      </label>
                      {(guest?.children ?? 0) > 0 && (
                        <label>
                          Menores
                          <select
                            value={selectedChildren}
                            onChange={event => setSelectedChildren(Number(event.target.value))}
                          >
                            {Array.from({ length: (guest?.children ?? 0) + 1 }, (_, count) => (
                              <option key={count} value={count}>{count}</option>
                            ))}
                          </select>
                          <small>Máximo {guest?.children} {guest?.children === 1 ? "menor" : "menores"}</small>
                        </label>
                      )}
                    </div>
                    <div className="rsvp-actions">
                      <button
                        className="button"
                        onClick={() => handleAttendance("yes")}
                        disabled={submitting || selectedAdults + selectedChildren === 0}
                      >
                        {submitting ? "Guardando..." : "Sí, ahí estaremos"}
                      </button>
                      <button
                        className="button button-outline"
                        onClick={() => handleAttendance("no")}
                        disabled={submitting}
                      >
                        {submitting ? "Guardando..." : "No podremos asistir"}
                      </button>
                    </div>
                    {submitError && (
                      <p className="rsvp-error">
                        Hubo un problema al guardar tu confirmación. Por favor
                        intenta de nuevo.
                      </p>
                    )}
                  </>
                ) : (
                  <>
                    <p className="eyebrow">Muchas gracias</p>
                    <h2>
                      {attendance === "yes"
                        ? "¡Nos vemos en la boda! 🤍"
                        : "Gracias por avisarnos."}
                    </h2>
                    <p>
                      {attendance === "yes"
                        ? `Hemos registrado tu confirmación de asistencia. Pase: ${formatGuestCapacity(selectedAdults, selectedChildren)}. En los próximos días recibirás tu pase digital por mensaje.`
                        : "Sentiremos mucho no compartir este día contigo, pero agradecemos muchísimo que nos lo hagas saber."}
                    </p>
                    <button
                      className="button"
                      onClick={() => setRsvpOpen(false)}
                    >
                      Cerrar
                    </button>
                  </>
                )}
              </div>
            </div>
          )}

          <button
            className={`music-float ${musicPlaying ? "is-playing" : ""}`}
            type="button"
            onClick={toggleMusic}
            aria-label={
              musicPlaying
                ? "Pausar nuestra canción"
                : "Reproducir nuestra canción"
            }
            aria-pressed={musicPlaying}
          >
            <span className="music-float-icon" aria-hidden="true">
              ♪
            </span>
            <span className="music-float-status" aria-hidden="true">
              {musicPlaying ? (
                <span className="music-equalizer">
                  <i />
                  <i />
                  <i />
                </span>
              ) : (
                <span className="music-pause">
                  <i />
                  <i />
                </span>
              )}
            </span>
          </button>

          <footer>
            <div className="monogram">
              L <span>&</span> J
            </div>
            <p>
              Con amor, {wedding.bride} & {wedding.groom}
            </p>
            <small>{wedding.dateLabel}</small>
          </footer>
        </>
      )}
    </main>
  );
}

export default App;
