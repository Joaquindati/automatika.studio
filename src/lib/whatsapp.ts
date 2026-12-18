/** Todos los contactos de la web terminan en WhatsApp (BRAND-MANUAL.md §15). */
export const WHATSAPP_NUMBER = "543416446621";
export const WHATSAPP_DISPLAY = "+54 341 644 6621";

/** Link a WhatsApp, con el mensaje ya escrito si se pasa uno. */
export function waLink(text?: string): string {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}
