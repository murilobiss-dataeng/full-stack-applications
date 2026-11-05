/** Contato WhatsApp — Eliane Ferreira Corretora */
export const WHATSAPP_PHONE = '5541996495225';
export const WHATSAPP_DISPLAY = '(41) 99649-5225';

/**
 * Usa api.whatsapp.com (oficial). wa.me costuma dar ERR_CONNECTION_RESET
 * atrás de proxy/firewall corporativo (ex.: Zscaler).
 * Texto curto e 100% ASCII / já percent-encoded.
 */
export const WHATSAPP_URL =
  'https://api.whatsapp.com/send?phone=5541996495225&text=Ola%2C%20tenho%20interesse%20no%20apartamento%20Botanique';
