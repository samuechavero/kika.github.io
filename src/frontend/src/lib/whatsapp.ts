export const WHATSAPP_NUMBER = "5493517668149";
export const WHATSAPP_DISPLAY = "+54 9 351 766-8149";
export const INSTAGRAM_HANDLE = "kika._rescates";
export const INSTAGRAM_URL = "https://instagram.com/kika._rescates";

/** Builds a wa.me deep link with a pre-filled, URL-encoded message. */
export function whatsappLink(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const URGENT_MESSAGE =
  "¡Hola Kika Rescates! Necesito ayuda con un animalito en situación de calle. ¿Me pueden orientar?";
