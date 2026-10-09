export function BotanicalSprig({ className = "", variant = 1 }: { className?: string; variant?: 1 | 2 | 3 }) {
  // Usa el mismo path que ya tienes, pero varía viewBox/escala con CSS según variant
  return (
    <svg className={`botanical-sprig sprig-variant-${variant} ${className}`} viewBox="0 0 180 245" aria-hidden="true">
      {/* ...tu contenido actual... */}
    </svg>
  );
}