import { useScrollReveal } from "../functions/useScrollReveal";

export const Reveal=({ children, className = "", delay }: { children: React.ReactNode; className?: string; delay?: 1 | 2 | 3 }) =>{
  const { ref, visible } = useScrollReveal<HTMLDivElement>();
  const delayClass = delay ? `reveal-delay-${delay}` : "";
  return (
    <div ref={ref} className={`reveal ${visible ? "is-visible" : ""} ${delayClass} ${className}`}>
      {children}
    </div>
  );
}
