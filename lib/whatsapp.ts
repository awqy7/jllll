import { siteConfig } from "@/config/site";

export function buildWhatsAppLink(message: string, number = siteConfig.whatsappNumber) {
  const digitsOnly = number.replace(/\D/g, "");
  return `https://wa.me/${digitsOnly}?text=${encodeURIComponent(message)}`;
}
