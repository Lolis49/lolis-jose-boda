import { useEffect, useState } from "react";

function formatNumber(value: number) {
  return String(value).padStart(2, "0");
} 
export const Countdown=({ targetDateISO }: { targetDateISO: string }) =>{
  const [countdown, setCountdown] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const update = () => {
      const target = new Date(targetDateISO).getTime();
      const diff = Math.max(0, target - Date.now());
      setCountdown({
        days: Math.floor(diff / 86400000),
        hours: Math.floor((diff / 3600000) % 24),
        minutes: Math.floor((diff / 60000) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    };
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, [targetDateISO]);

  return (
    <div className="countdown">
      {[
        ["Días", countdown.days],
        ["Horas", countdown.hours],
        ["Minutos", countdown.minutes],
        ["Segundos", countdown.seconds],
      ].map(([label, value]) => (
        <div className="countdown-item" key={label}>
          <strong key={String(value)} className="tick">{formatNumber(Number(value))}</strong>
          <span>{label}</span>
        </div>
      ))}
    </div>
  );
}
