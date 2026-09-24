import { useState } from "react";
import { wedding } from "../data";
import { downloadICS, googleCalendarUrl } from "../helpers/calendar";

export const AddToCalendar=()=> {
const [open, setOpen] = useState(false);

  const eventData = {
    title: `Boda de ${wedding.bride} & ${wedding.groom}`,
    description: `Los esperamos para celebrar nuestra boda. Ceremonia: ${wedding.venue}`,
    location: wedding.venue,
    startISO: wedding.dateISO,
    endISO: wedding.eventEndISO,
  };

  return (
    <>
    <div className="add-to-calendar">
      <button className="button button-outline" onClick={() => setOpen((v) => !v)}>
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