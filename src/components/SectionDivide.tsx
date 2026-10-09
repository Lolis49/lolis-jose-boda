import { BotanicalSprig } from "./BotanicalSprig";

export function SectionDivider() {
  return (
    <div className="section-divider" aria-hidden="true">
      <span />
      <BotanicalSprig variant={3} className="divider-sprig" />
      <span />
    </div>
  );
}