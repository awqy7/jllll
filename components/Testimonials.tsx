"use client";

import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { siteConfig } from "@/config/site";

export function Testimonials() {
  return (
    <section id="testimonials" className="scroll-margin section-shell pt-0">
      <SectionHeading
        eyebrow={
          <>
            <Star className="h-4 w-4" />
            Testimonials
          </>
        }
        title="Trust-building social proof with a polished, premium tone."
        description="Use these static testimonials as placeholders now, then replace them with real client feedback once the operation starts collecting reviews."
        centered
      />

      <div className="mt-12 grid gap-5 md:grid-cols-2">
        {siteConfig.testimonials.map((testimonial, index) => (
          <motion.article
            key={testimonial.name}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: index * 0.05 }}
            className="premium-card p-6 sm:p-8"
          >
            <div className="flex items-center justify-between">
              <Quote className="h-9 w-9 text-lilac-400" />
              <div className="flex gap-1 text-lilac-700" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }).map((_, starIndex) => (
                  <Star key={starIndex} className="h-4 w-4 fill-current" />
                ))}
              </div>
            </div>
            <blockquote className="mt-6 text-base leading-8 text-ink-900">
              “{testimonial.quote}”
            </blockquote>
            <div className="mt-6 border-t border-soft-200 pt-5">
              <p className="font-black tracking-[-0.02em] text-ink-900">{testimonial.name}</p>
              <p className="mt-1 text-sm font-semibold text-ink-600">{testimonial.role}</p>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
