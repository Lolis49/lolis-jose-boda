import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { GuestRow } from "../database/guests";
import { invitationWhatsApp } from "../helpers/guestInvitation";

type Props = {
  guest: GuestRow;
  disabled: boolean;
  onEdit: () => void;
  onDelete: () => void;
  onCopy: () => void;
};

export function GuestActionsMenu({ guest, disabled, onEdit, onDelete, onCopy }: Props) {
  const [position, setPosition] = useState<{ top: number; left: number } | null>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const popup = useRef<HTMLDivElement>(null);
  const id = useId();
  function close() { setPosition(null); }
  useEffect(() => {
    if (!position) return;
    popup.current?.querySelector<HTMLElement>("button, a")?.focus();
    function outside(event: PointerEvent) {
      if (!popup.current?.contains(event.target as Node) && !trigger.current?.contains(event.target as Node)) close();
    }
    function keydown(event: KeyboardEvent) {
      if (event.key === "Escape") { event.preventDefault(); close(); trigger.current?.focus(); }
    }
    function scroll(event: Event) {
      if (!popup.current?.contains(event.target as Node)) close();
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", keydown);
    window.addEventListener("resize", close);
    window.addEventListener("scroll", scroll, true);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", keydown);
      window.removeEventListener("resize", close);
      window.removeEventListener("scroll", scroll, true);
    };
  }, [position]);
  useEffect(() => { if (disabled) close(); }, [disabled]);
  function select(action: () => void) {
    close(); trigger.current?.focus(); action();
  }
  return <>
    <button ref={trigger} type="button" className="guest-menu-trigger" disabled={disabled}
      aria-label={`Acciones de ${guest.name}`} aria-expanded={!!position} aria-controls={position ? id : undefined}
      onClick={() => {
        if (position) { close(); return; }
        const rect = trigger.current!.getBoundingClientRect();
        const height = Math.min(240, window.innerHeight - 24);
        setPosition({
          left: Math.max(12, Math.min(rect.right - 248, window.innerWidth - 260)),
          top: Math.max(12, rect.bottom + height + 8 <= window.innerHeight ? rect.bottom + 8 : rect.top - height - 8),
        });
      }}>
      <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="5" cy="12" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="19" cy="12" r="1.8"/></svg>
    </button>
    {position && !disabled && createPortal(
      <div ref={popup} id={id} className="guest-action-popup" style={position}
        onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget as Node)) close(); }}>
        <p className="guest-action-heading">{guest.name}<span>{guest.folio}</span></p>
        <button type="button" onClick={() => select(onEdit)}><span aria-hidden="true">✎</span>Editar invitado</button>
        <a href={invitationWhatsApp(guest)} target="_blank" rel="noopener noreferrer" onClick={() => select(() => {})}><span aria-hidden="true">↗</span>Enviar por WhatsApp</a>
        <button type="button" onClick={() => select(onCopy)}><span aria-hidden="true">⧉</span>Copiar enlace</button>
        <div className="guest-action-separator" />
        <button type="button" className="guest-action-delete" onClick={() => select(onDelete)}><span aria-hidden="true">×</span>Eliminar invitado</button>
      </div>, document.body,
    )}
  </>;
}
