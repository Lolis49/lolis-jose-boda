import { useEffect, useRef, useState } from "react";
import { wedding } from "../data";
import { downloadICS, googleCalendarUrl } from "../helpers/calendar";

export const AddToCalendar=()=> {
const [open, setOpen] = useState(false);
const calendarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const handleOutsideClick = (event: PointerEvent) => {
      if (event.target instanceof Node && !calendarRef.current?.contains(event.target)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("pointerdown", handleOutsideClick);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handleOutsideClick);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  const eventData = {
    title: `Boda de ${wedding.bride} & ${wedding.groom}`,
    description: `Los esperamos para celebrar nuestra boda. Ceremonia: ${wedding.venue}`,
    location: wedding.venue,
    startISO: wedding.dateISO,
    endISO: wedding.eventEndISO,
  };

  return (
    <>
    <div className="add-to-calendar" ref={calendarRef}>
      <button className="button button-outline" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
        📅 Agregar a mi calendario
      </button>
      {open && (
        
        <div className="calendar-options">
             <a
            href={googleCalendarUrl(eventData)}
            target="_blank"
            rel="noreferrer"
            className="calendar-option"
          >
            Google Calendar
          </a>
          <button className="calendar-option" onClick={() => downloadICS(eventData)}>
            Apple Calendar / Outlook (.ics)
          </button>
        </div>
      )}
    </div>
    </>
  );
}
