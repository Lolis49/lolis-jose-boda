function formatICSDate(date: Date) {
  return date.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
}

export function downloadICS({
  title,
  description,
  location,
  startISO,
  endISO,
}: {
  title: string;
  description: string;
  location: string;
  startISO: string;
  endISO: string;
}) {
  const start = formatICSDate(new Date(startISO));
  const end = formatICSDate(new Date(endISO));

  const icsContent = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Boda LJ//ES",
    "BEGIN:VEVENT",
    `UID:${Date.now()}@boda-lj`,
    `DTSTAMP:${formatICSDate(new Date())}`,
    `DTSTART:${start}`,
    `DTEND:${end}`,
    `SUMMARY:${title}`,
    `DESCRIPTION:${description}`,
    `LOCATION:${location}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "boda-lj.ics";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function googleCalendarUrl({
  title,
  description,
  location,
  startISO,
  endISO,
}: {
  title: string;
  description: string;
  location: string;
  startISO: string;
  endISO: string;
}) {
  const start = formatICSDate(new Date(startISO));
  const end = formatICSDate(new Date(endISO));
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: title,
    dates: `${start}/${end}`,
    details: description,
    location,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}