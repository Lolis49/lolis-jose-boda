const PETAL = "M0 0C-15 -8 -17 -30 0 -38C17 -30 15 -8 0 0Z";
const LEAF = "M0 0C-16 -14 -14 -38 0 -52C14 -38 16 -14 0 0Z";

export function PaperDefs() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
      <defs>
        <filter id="pp-shadow" x="-30%" y="-30%" width="160%" height="170%">
          <feDropShadow dx="0" dy="2" stdDeviation="2.4" floodColor="#675680" floodOpacity="0.22" />
        </filter>

        <linearGradient id="pp-outer" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" style={{ stopColor: "var(--mauve)" }} />
          <stop offset="1" stopColor="#FFFFFF" />
        </linearGradient>
        <linearGradient id="pp-mid" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" style={{ stopColor: "var(--dusty-rose)" }} />
          <stop offset="1" stopColor="#FBF3F6" />
        </linearGradient>
        <linearGradient id="pp-inner" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" style={{ stopColor: "var(--lavender)" }} />
          <stop offset="1" style={{ stopColor: "var(--mauve)" }} />
        </linearGradient>
        <linearGradient id="pp-leaf" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" style={{ stopColor: "var(--olive)" }} />
          <stop offset="1" stopColor="#E3EADF" />
        </linearGradient>

        {/* Rosa de papel: 3 capas de pétalos con sombra propia */}
        <symbol id="paper-rose" viewBox="-50 -50 100 100">
          <g filter="url(#pp-shadow)">
            {[0, 1, 2, 3, 4, 5].map((k) => (
              <path key={k} d={PETAL} fill="url(#pp-outer)" transform={`rotate(${k * 60})`} />
            ))}
          </g>
          <g filter="url(#pp-shadow)">
            {[0, 1, 2, 3, 4].map((k) => (
              <path key={k} d={PETAL} fill="url(#pp-mid)" transform={`rotate(${36 + k * 72}) scale(.72)`} />
            ))}
          </g>
          <g filter="url(#pp-shadow)">
            {[0, 1, 2, 3].map((k) => (
              <path key={k} d={PETAL} fill="url(#pp-inner)" transform={`rotate(${k * 90}) scale(.46)`} />
            ))}
          </g>
          <circle r="3.5" style={{ fill: "var(--dusty-rose)" }} />
        </symbol>

        {/* Hoja de papel con nervadura */}
        <symbol id="paper-leaf" viewBox="-20 -55 40 58">
          <g filter="url(#pp-shadow)">
            <path d={LEAF} fill="url(#pp-leaf)" />
          </g>
          <path d="M0 -3L0 -46" stroke="#fff" strokeOpacity=".6" strokeWidth=".8" fill="none" />
        </symbol>
      </defs>
    </svg>
  );
}

export function PaperFlowers({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`paper-flowers ${className}`}
      viewBox="0 0 900 380"
      preserveAspectRatio="xMidYMin meet"
      aria-hidden="true"
    >
      {/* Hojas (atrás) */}
      <use href="#paper-leaf" x="20"  y="20"  width="90" height="130" transform="rotate(-70 65 85)" />
      <use href="#paper-leaf" x="110" y="70"  width="80" height="115" transform="rotate(-35 150 127)" />
      <use href="#paper-leaf" x="210" y="100" width="70" height="100" transform="rotate(-12 245 150)" />
      <use href="#paper-leaf" x="790" y="10"  width="90" height="130" transform="rotate(70 835 75)" />
      <use href="#paper-leaf" x="690" y="90"  width="80" height="115" transform="rotate(35 730 147)" />
      <use href="#paper-leaf" x="590" y="100" width="70" height="100" transform="rotate(12 625 150)" />

      {/* Rosas (adelante) */}
      <use href="#paper-rose" x="180" y="-50" width="180" height="180" />
      <use href="#paper-rose" x="540" y="-55" width="200" height="200" />
      <use href="#paper-rose" x="70"  y="90"  width="120" height="120" />
      <use href="#paper-rose" x="725" y="85"  width="130" height="130" />
      <use href="#paper-rose" x="325" y="-55" width="250" height="250" />
    </svg>
  );
}