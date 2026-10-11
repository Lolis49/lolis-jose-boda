import { useScrollReveal } from "../functions/useScrollReveal";

export const Reveal=({ children, className = "", delay, variant = "up" }: {
  children: React.ReactNode; className?: string; delay?: 1 | 2 | 3;
  variant?: "up" | "left" | "right" | "zoom" | "curtain";
}) =>{
  const { ref, visible } = useScrollReveal<HTMLDivElement>();
  const delayClass = delay ? `reveal-delay-${delay}` : "";
  return (
    <div ref={ref} className={`reveal reveal-${variant} ${visible ? "is-visible" : ""} ${delayClass} ${className}`}>
      {children}
    </div>
  );
}
