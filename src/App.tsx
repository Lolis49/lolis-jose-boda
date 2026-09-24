import { useEffect, useMemo, useRef, useState } from "react";
import { guests, wedding } from "./data";
import { useScrollReveal } from "./functions/useScrollReveal";
import { Reveal } from "./components/Reveal";
import { Countdown } from "./components/countDown";
import { Gallery } from "./components/Gallery";
import { EmbeddedMap } from "./components/Map";
import { DressCodeIcon } from "./components/DressCodeIcon";
import { AddToCalendar } from "./components/AddToCalendar";

function getFolio() {
  return new URLSearchParams(window.location.search).get("folio")?.trim().toUpperCase() ?? "";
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
          {children} {children === 1 ? "niño" : "niños"}
        </span>
      )}
    </span>
  );
}

function BotanicalSprig({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`botanical-sprig ${className}`}
      viewBox="0 0 180 245"
      aria-hidden="true"
    >
      <path className="sprig-stem" d="M88 238C93 176 78 119 113 12" />
      <path
        className="sprig-leaf"
        d="M84 183c-38-7-53-33-48-60 34 8 48 33 48 60Z"
      />
      <path
        className="sprig-leaf"
        d="M91 150c31-22 57-17 72 4-29 21-55 17-72-4Z"
      />
      <path
        className="sprig-leaf"
        d="M84 113C53 98 45 72 56 49c29 17 37 43 28 64Z"
      />
      <path
        className="sprig-leaf"
        d="M100 85c19-29 44-34 66-21-18 29-43 35-66 21Z"
      />
      <circle className="sprig-bud" cx="113" cy="27" r="7" />
      <circle className="sprig-bud" cx="66" cy="64" r="5" />
    </svg>
  );
}

function DetailIcon({
  type,
}: {
  type: "ceremony" | "reception" | "dress" | "gift" | "padrinos";
}) {
  const paths = {
    ceremony: (
      <>
        <path d="M5 18h14M7 18V9l5-4 5 4v9M4 21h16M10 12h4M12 10v4" />
      </>
    ),
    reception: (
      <>
        <path d="M4 7h16M6 7v4a6 6 0 0 0 12 0V7M12 17v4M8 21h8" />
      </>
    ),
    dress: (
      <>
        <path d="m8 5 4 3 4-3 4 5-3 3v8H7v-8l-3-3 4-5Z" />
        <path d="M12 8v13" />
      </>
    ),
    gift: (
      <>
        <path d="M4 10h16v11H4zM3 7h18v3H3zM12 7v14M12 7C7 7 7 3 9 3c2 0 3 4 3 4Zm0 0c5 0 5-4 3-4-2 0-3 4-3 4Z" />
      </>
    ),
    padrinos: (
      <>
        <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM5 21c0-4 3-7 7-7s7 3 7 7M4 6h2M18 6h2" />
      </>
    ),
  };
  return (
    <span className="detail-icon">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {paths[type]}
      </svg>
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

function ProgramIcon({
  type,
}: {
  type: "ceremony" | "reception" | "dinner" | "toast" | "dance";
}) {
  const icons = {
    ceremony: (
      <>
        <path d="M8 21V10l4-5 4 5v11M4 21h16M6 12h12M12 5V2M10 16h4M12 14v4" />
        <path d="M3 21h18" />
      </>
    ),
    reception: (
      <>
        <circle cx="9" cy="12" r="5" />
        <circle cx="15" cy="12" r="5" />
        <path d="M9 7.8c1.6-2 4.4-2 6 0M7 4l2 2M17 4l-2 2" />
      </>
    ),
    dinner: (
      <>
        <path d="M5 7h14l-1.2 11H6.2L5 7ZM3 7h18M9 4h6M12 4V2M9 12h6M12 9v6" />
        <path d="M8 21h8" />
      </>
    ),
    toast: (
      <>
        <path d="M6 4h5l-1 8-2 3-2-3-1-8ZM13 4h5l-1 8-2 3-2-3-1-8ZM8 15v6M16 15v6M5 21h6M13 21h6" />
      </>
    ),
    dance: (
      <>
        <path d="M6 20c3-2 9-2 12 0M9 16c1-3 5-3 6 0M12 3v8M9 6l3-3 3 3M8 12l4-1 4 1M6 8l2 4M18 8l-2 4" />
        <path d="M4 4l1 1M19 4l-1 1" />
      </>
    ),
  };
  return (
    <span className="program-icon">
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {icons[type]}
      </svg>
    </span>
  );
}

function App() {
  const folio = getFolio();
  const guest = guests[folio];
  const folioInvalido = folio !== "" && !guest;

  const [opened, setOpened] = useState(false);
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

  // useEffect(() => {
  //   const update = () => {
  //     const target = new Date(wedding.dateISO).getTime();
  //     const diff = Math.max(0, target - Date.now());
  //     setCountdown({
  //       days: Math.floor(diff / 86400000),
  //       hours: Math.floor((diff / 3600000) % 24),
  //       minutes: Math.floor((diff / 60000) % 60),
  //       seconds: Math.floor((diff / 1000) % 60),
  //     });
  //   };
  //   update();
  //   const timer = window.setInterval(update, 1000);
  //   return () => window.clearInterval(timer);
  // }, []);

  return (
    <main>
      {!opened && (
        <section className="cover">
          <div className="cover-overlay" />
          <BotanicalSprig className="cover-sprig cover-sprig-left" />
          <BotanicalSprig className="cover-sprig cover-sprig-right" />
          <div className="cover-content">
            <p className="eyebrow">Una historia que continúa</p>
            <div className="monogram">
              L <span>&</span> J
            </div>
            <h1>
              {wedding.bride} <span>&</span> {wedding.groom}
            </h1>
            <p className="cover-date">{wedding.dateLabel}</p>
            <button
              className="button button-light"
              onClick={() => setOpened(true)}
            >
              Abrir invitación
            </button>
          </div>
          <div className="scroll-hint">desliza para comenzar ↓</div>
        </section>
      )}

      {opened && (
        <>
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
          {folioInvalido && (
            <div className="folio-banner">
              No encontramos tu invitación.
              Desliza hasta el final para más información, o contáctanos directamente.
            </div>
          )}

          <section id="inicio" className="hero section">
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
                    <span>Preparamos esta invitación especialmente para</span>
                    <strong>{guest.name}</strong>
                    {/* <p><strong><GuestCapacity adults={guest.adults} children={guest.children} /></strong></p> */}
                    <span>Con mucho cariño te hemos reservado lugar para</span>
                    <small className="guest-pass-details">
                      <GuestCapacity
                        adults={guest.adults}
                        children={guest.children}
                      />{" "}
                    </small>
                  </div>
                )}
              </div>
            </Reveal>
            <div className="hero-photo photo-placeholder framed-photo">
              <img
                src="/img/novios1.jpg"
                alt={`${wedding.bride} y ${wedding.groom}`}
              />
              <BotanicalSprig className="photo-sprig" />
            </div>
          </section>

          <section id="historia" className="section story">
            <BotanicalSprig className="story-sprig" />
            <Reveal>
              <div className="section-heading">
                <p className="eyebrow olive-text">Nuestra historia</p>
                <h2>
                  Y así comienza
                  <br />
                  <em>un nuevo capítulo</em>
                </h2>
              </div>
            </Reveal>
            <Reveal delay={2}>
              <div className="story-grid">
                <div className="photo-placeholder tall">
                  <img
                    src="/img/novios2.jpg"
                    alt={`${wedding.bride} y ${wedding.groom} compartiendo un momento especial`}
                  />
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

          <section id="galeria" className="section gallery-section">
            <div className="section-heading centered">
              <p className="eyebrow olive-text">Momentos</p>
              <h2>
                Nuestra <em>galería</em>
              </h2>
            </div>
            <Gallery />
          </section>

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

            <div className="events-grid">
              <Reveal delay={1}>
                <article className="event-card">
                  <span className="event-number">01</span>
                  <DetailIcon type="ceremony" />
                  <p className="eyebrow">Ceremonia</p>
                  <h3>{wedding.ceremonyTime}</h3>
                  <p>{wedding.venue}</p>
                  <small>{wedding.city}</small>
                  <EmbeddedMap
                    src={wedding.ceremonyMapEmbedUrl}
                    title="Ubicación de la ceremonia"
                  />
                  <LocationLink href={wedding.ceremonyMapUrl} />
                </article>
              </Reveal>
              <Reveal delay={2}>
                <article className="event-card featured">
                  <span className="event-number">02</span>
                  <DetailIcon type="reception" />
                  <p className="eyebrow">Recepción</p>
                  <h3>{wedding.receptionTime}</h3>
                  <p>Cena · Brindis · Música · Celebración</p>
                  <small>{wedding.venue}</small>
                  <EmbeddedMap
                    src={wedding.receptionMapEmbedUrl}
                    title="Ubicación de la recepción"
                  />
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
                <Reveal key={time} delay={((index % 3) + 1) as 1 | 2 | 3}>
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

          <section className="section parents-section">
            <Reveal>
              <div className="section-heading centered">
                <p className="eyebrow olive-text">Con la bendición de</p>
                <h2>Nuestros padres</h2>
              </div>
              <div className="parents-grid">
                <article className="parents-card">
                  <p className="eyebrow">Padres de la novia</p>
                  <h3>
                    {wedding.brideParents[0]} <span>&amp;</span>{" "}
                    {wedding.brideParents[1]}
                  </h3>
                </article>
                <article className="parents-card">
                  <p className="eyebrow">Padres del novio</p>
                  <h3>
                    {wedding.groomParents[0]} <span>&amp;</span>{" "}
                    {wedding.groomParents[1]}
                  </h3>
                </article>
              </div>
            </Reveal>
          </section>

          <section className="section details-grid">
            <Reveal>
              <article>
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
              <article>
                <DetailIcon type="gift" />
                <p className="eyebrow olive-text">Regalos</p>
                <h2>Su presencia es nuestro mejor regalo</h2>
                <p>
                  Si desean tener un detalle con nosotros, pueden consultar
                  nuestras mesas de regalos.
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
              </article>
            </Reveal>
            <Reveal>
              <article className="sponsors-card">
                <DetailIcon type="padrinos" />
                <p className="eyebrow olive-text">Ceremonia religiosa</p>
                <h2>Padrinos</h2>
                <p className="sponsors-names">
                  Victor Gallegos <span>&amp;</span> Cristal Chavez
                </p>
                <p>
                  Gracias por acompañarnos y ser parte tan especial de este día.
                </p>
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

  {guest ? (
    <>
      <p className="rsvp-name">{guest.name}</p>
      <p>Tu pase es válido para <strong><GuestCapacity adults={guest.adults} children={guest.children} /></strong>.</p>
      <button className="button" onClick={() => setRsvpOpen(true)}>Confirmar asistencia</button>
    </>
  ) : folioInvalido ? (
    <>
      <div className="folio-error">
        <span className="folio-error-icon" aria-hidden="true">!</span>
        <p>Lo sentimos, no encontramos una invitación válida para este enlace.</p>
      </div>
      <p>Enviame un mensaje por WhatsApp y con gusto te hago llegar el enlace correcto de tu invitación. </p>
      <div className="folio-help">
        <a className="button button-outline" href="/">Intentar de nuevo</a>
      </div>
    </>
  ) : (
    <>
      <p>Lo sentimos, no encontramos una invitación válida para este enlace</p>
      <div className="folio-help">
        Enviame un mensaje por WhatsApp y con gusto te hago llegar el enlace correcto de tu invitación.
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
                    <div className="rsvp-actions">
                      <button
                        className="button"
                        onClick={() => setAttendance("yes")}
                      >
                        Sí, ahí estaremos
                      </button>
                      <button
                        className="button button-outline"
                        onClick={() => setAttendance("no")}
                      >
                        No podremos asistir
                      </button>
                    </div>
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
                        ? `Hemos registrado tu intención de asistir. Pase: ${formatGuestCapacity(guest!.adults, guest!.children)}.`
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

          <audio
            ref={musicRef}
            preload="metadata"
            onEnded={() => setMusicPlaying(false)}
          >
            <source src={wedding.musicUrl} type="audio/mpeg" />
          </audio>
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
              {musicPlaying ? "Ⅱ" : "♪"}
            </span>
            <span className="music-float-copy">
              <small>
                {musicPlaying ? "Reproduciendo" : "Nuestra canción"}
              </small>
              <strong>{musicPlaying ? "Pausar" : "Escuchar"}</strong>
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
