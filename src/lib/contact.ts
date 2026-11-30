// Datos de contacto de Red Borincana. Cada valor vacío oculta lo que depende de él
// (el teléfono del encabezado y del pie, y el botón de WhatsApp), así que nada se
// muestra a medias mientras falte un dato.

// Cómo se ve el número en pantalla, por ejemplo "(787) 555-0123".
export const PHONE_DISPLAY = "(939) 300-4718";

// Para el enlace de llamada (tel:), con código de país y solo dígitos, por ejemplo "+17875550123".
export const PHONE_TEL = "+19393004718";

// Para WhatsApp (wa.me): código de país y solo dígitos, sin "+", por ejemplo "17875550123".
export const WHATSAPP_NUMBER = "19393004718";

// Mensaje que ya aparece escrito cuando la persona abre el chat.
export const WHATSAPP_MESSAGE = "Hola, quisiera información sobre Red Borincana.";

// Enlace de WhatsApp con un mensaje inicial a escoger (por ejemplo, uno distinto para cooperativas o instaladores).
export function whatsappLink(message: string = WHATSAPP_MESSAGE) {
  return WHATSAPP_NUMBER ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}` : "";
}

export const whatsappHref = whatsappLink();

// Redes sociales del encabezado. Un valor vacío oculta su ícono, para no dejar enlaces que no llevan a ningún lado.
export const INSTAGRAM_URL = "https://www.instagram.com/redborincana/";
export const FACEBOOK_URL = "https://www.facebook.com/profile.php?id=61595811911572";
export const LINKEDIN_URL = "https://pr.linkedin.com/company/fundacionborincana";
