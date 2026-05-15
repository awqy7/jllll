"use client";

import { motion } from "framer-motion";
import { ArrowRight, MessageCircleMore } from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export function FinalCTA() {
  const finalLink = buildWhatsAppLink(siteConfig.defaultMessages.finalCta);

  return (
    <section className="section-shell pt-0">
      <motion.div
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.24 }}
        transition={{ duration: 0.55 }}
        className="relative overflow-hidden rounded-[2rem] border border-white/80 bg-white/[0.85] px-6 py-12 text-center shadow-glow backdrop-blur sm:px-8 lg:px-12 lg:py-16"
      >
        <div className="pointer-events-none absolute left-1/2 top-0 h-56 w-56 -translate-x-1/2 rounded-full bg-lilac-400/20 blur-3xl" />
        <div className="relative">
          <span className="eyebrow">
            <MessageCircleMore className="h-4 w-4" />
            Final call to action
          </span>
          <h2 className="mx-auto mt-5 max-w-4xl text-4xl font-black tracking-[-0.05em] text-ink-900 sm:text-5xl lg:text-6xl">
            Ready to make your home shine?
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-ink-600 sm:text-lg">
            Start a direct WhatsApp conversation and request your cleaning quote in seconds.
          </p>
          <a href={finalLink} target="_blank" rel="noreferrer" className="gradient-button mt-8">
            Book via WhatsApp
            <ArrowRight className="h-5 w-5" />
          </a>
        </div>
      </motion.div>
    </section>
  );
}
