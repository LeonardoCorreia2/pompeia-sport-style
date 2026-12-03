export const WHATSAPP_NUMBER = "5514998627245";
export const WHATSAPP_DISPLAY = "+55 14 99862-7245";
export const INSTAGRAM_URL = "https://www.instagram.com/lojakvl.ofc/";
export const INSTAGRAM_HANDLE = "@lojakvl.ofc";

export function whatsappLink(message = "Olá! Vim pelo site da KVL Grife e quero saber mais sobre as peças.") {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const ADDRESS_LINE = "Av Senador Rodolfo Miranda 337, Centro Pompéia-SP";
export const ADDRESS_MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS_LINE)}`;
