"use client";

import { motion } from "framer-motion";
import { Crown } from "lucide-react";
import { siteConfig } from "@/config/site";
import { SectionHeading } from "@/components/SectionHeading";

export function About() {
  return (
    <section id="why-us" className="scroll-margin section-shell">
      <SectionHeading
        eyebrow={
          <>
            <Crown className="h-4 w-4" />
            Why choose us
          </>
        }
        title="A cleaning experience designed to feel premium from the first click."
        description="Dry Luxe Cleaning combines visual trust, fast communication and a refined service promise. Every section of this landing page is built to move visitors closer to a quote request."
      />

      <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {siteConfig.highlights.map((item, index) => {
          const Icon = item.icon;
          return (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.22 }}
              transition={{ duration: 0.45, delay: index * 0.04 }}
              className="premium-card p-6 sm:p-7"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-lilac-100 text-lilac-700 shadow-card">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="mt-6 text-xl font-black tracking-[-0.03em] text-ink-900">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-ink-600">{item.description}</p>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
