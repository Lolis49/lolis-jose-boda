import { useMemo } from "react";

export function FloatingPetals({ count = 12 }: { count?: number }) {
  const petals = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 15,
        duration: 12 + Math.random() * 10,
        size: 10 + Math.random() * 10,
      })),
    [count]
  );

  return (
    <div className="petals-container" aria-hidden="true">
      {petals.map((p: { id: number; left: number; delay: number; duration: number; size: number }) => (
        <span
          key={p.id}
          className="petal"
          style={{
            left: `${p.left}%`,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
            width: p.size,
            height: p.size,
          }}
        />
      ))}
    </div>
  );
}