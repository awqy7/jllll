"use client";

import { motion } from "framer-motion";
import { CircleCheckBig } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { siteConfig } from "@/config/site";

export function HowItWorks() {
  return (
    <section id="how-it-works" className="scroll-margin section-shell pt-0">
      <div className="rounded-[2rem] bg-gradient-to-br from-lilac-700 via-lilac-600 to-lilac-400 px-6 py-12 text-white shadow-glow sm:px-8 lg:px-12 lg:py-16">
        <SectionHeading
          eyebrow={
            <span className="inline-flex items-center gap-2 text-white">
              <CircleCheckBig className="h-4 w-4" />
              How it works
            </span>
          }
          title="Four simple steps from first click to a cleaner home."
          description="The flow is intentionally frictionless: choose a service, send your request, agree on timing and enjoy the result."
        />

        <div className="mt-12 grid gap-5 lg:grid-cols-4">
          {siteConfig.steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.article
                key={step.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.22 }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                className="rounded-[1.75rem] border border-white/25 bg-white/[0.14] p-6 shadow-card backdrop-blur"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-lilac-700 shadow-card">
                    <Icon className="h-6 w-6" />
                  </div>
                  <span className="text-5xl font-black tracking-[-0.06em] text-white/30">
                    0{index + 1}
                  </span>
                </div>
                <h3 className="mt-6 text-xl font-black tracking-[-0.03em] text-white">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-white/[0.85]">{step.description}</p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
