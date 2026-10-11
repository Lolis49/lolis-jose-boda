export function BotanicalSprig({ className = "", variant = 1 }: { className?: string; variant?: 1 | 2 | 3 }) {
  return (
    <svg className={`botanical-sprig sprig-variant-${variant} ${className}`} viewBox="0 0 180 245" aria-hidden="true">
      <path className="sprig-stem" d="M88 235C104 187 73 129 104 24M94 199Q60 182 35 151M94 173Q127 155 148 122M89 145Q59 128 40 99M91 115Q122 98 140 68M97 79Q77 63 68 39" />
      <g className="sprig-leaf">
        <path d="M35 151Q12 150 12 124Q37 127 35 151Z" />
        <path d="M52 170Q27 177 22 153Q45 150 52 170Z" />
        <path d="M72 186Q48 196 42 175Q66 168 72 186Z" />
        <path d="M148 122Q145 97 168 88Q175 112 148 122Z" />
        <path d="M133 144Q137 119 158 119Q157 144 133 144Z" />
        <path d="M112 161Q115 138 137 137Q136 160 112 161Z" />
        <path d="M40 99Q17 98 17 73Q42 76 40 99Z" />
        <path d="M61 122Q36 130 31 106Q55 104 61 122Z" />
        <path d="M140 68Q136 44 157 34Q165 58 140 68Z" />
        <path d="M121 93Q124 68 146 67Q146 89 121 93Z" />
        <path d="M68 39Q47 37 49 15Q72 20 68 39Z" />
        <path d="M85 65Q62 70 60 48Q82 48 85 65Z" />
        <path d="M104 32Q92 15 108 5Q122 21 104 32Z" />
      </g>
      <g className="sprig-bud">
        <circle cx="35" cy="145" r="3" />
        <circle cx="149" cy="117" r="3" />
        <circle cx="140" cy="63" r="3" />
      </g>
    </svg>
  );
}
