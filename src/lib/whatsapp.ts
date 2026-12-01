/**
 * WhatsApp contact links. The hotel has no WhatsApp Business API, so we build a
 * pre-filled wa.me link and the guest taps Send in their own WhatsApp.
 */

/** Reservations desk, digits only with country code — the form wa.me requires. */
export const WHATSAPP_NUMBER = "917073873670";

/** Same number, formatted for display in the UI. */
export const WHATSAPP_DISPLAY = "+91 70738 73670";

/** Front desk second line, used for tel: links only. */
export const PHONE_SECONDARY = "+919145824248";

/** Local-time ISO date `offset` days from today, for form defaults. */
export function isoDaysFromToday(offset: number): string {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

/** wa.me deep link with the message pre-filled and URL-encoded. */
export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

/** Short enquiry link for the floating button and general "chat with us" CTAs. */
export function enquiryUrl(
  message = "Hello The Tasey, I would like to enquire about room availability and dining.",
): string {
  return buildWhatsAppUrl(message);
}
