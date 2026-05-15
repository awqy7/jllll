"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { siteConfig } from "@/config/site";
import { SectionHeading } from "@/components/SectionHeading";

export function Services() {
  return (
    <section id="services" className="scroll-margin section-shell pt-0">
      <div className="glass-panel overflow-hidden p-6 sm:p-8 lg:p-10">
        <SectionHeading
          eyebrow={
            <>
              <Sparkles className="h-4 w-4" />
              Services
            </>
          }
          title="Cleaning solutions for homes, rentals and light commercial spaces."
          description="Offer a service menu that feels structured, trustworthy and easy to scan. Visitors can quickly identify what fits their need before starting a WhatsApp quote."
        />

        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {siteConfig.services.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.article
                key={service.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.22 }}
                transition={{ duration: 0.45, delay: index * 0.04 }}
                className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-white/90 bg-white/90 shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-glow"
              >
                <div className="relative h-56 w-full shrink-0 overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img 
                    src={service.image} 
                    alt={service.title} 
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" 
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="relative z-10 -mt-12 mb-4 flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border-4 border-white bg-gradient-to-br from-lilac-100 to-white text-lilac-700 shadow-card">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-xl font-black tracking-[-0.03em] text-ink-900">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-ink-600">{service.description}</p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
