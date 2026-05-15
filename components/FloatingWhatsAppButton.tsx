"use client";

import { MessageCircleMore } from "lucide-react";
import { motion } from "framer-motion";
import { siteConfig } from "@/config/site";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export function FloatingWhatsAppButton() {
  return (
    <motion.a
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.45, delay: 0.6 }}
      href={buildWhatsAppLink(siteConfig.defaultMessages.floating)}
      target="_blank"
      rel="noreferrer"
      aria-label="Open WhatsApp chat"
      className="fixed bottom-5 right-5 z-50 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-lilac-600 to-lilac-700 text-white shadow-glow transition duration-300 hover:-translate-y-1 hover:brightness-110 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-lilac-300"
    >
      <MessageCircleMore className="h-7 w-7" />
    </motion.a>
  );
}
