"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Images } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { siteConfig } from "@/config/site";

export function BeforeAfter() {
  return (
    <section id="results" className="scroll-margin section-shell pt-0">
      <SectionHeading
        eyebrow={
          <>
            <Images className="h-4 w-4" />
            Before &amp; After
          </>
        }
        title="Proof-driven visuals that make the transformation feel immediate."
        description="This section uses static mock artwork now, but the structure is ready for real project photos later. Replace the local images in the public/images folder whenever you have client results."
        centered
      />

      <div className="mt-12 grid gap-6 xl:grid-cols-3">
        {siteConfig.results.map((result, index) => (
          <motion.article
            key={result.title}
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.22 }}
            transition={{ duration: 0.5, delay: index * 0.06 }}
            className="premium-card overflow-hidden"
          >
            <div className="grid grid-cols-2 border-b border-soft-200">
              <div className="relative overflow-hidden border-r border-soft-200">
                <span className="absolute left-4 top-4 z-10 rounded-full bg-ink-900/[0.85] px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-white">
                  Before
                </span>
                <Image
                  src={result.before}
                  alt={`${result.title} before cleaning`}
                  width={520}
                  height={430}
                  className="h-full min-h-[220px] w-full object-cover transition duration-500 hover:scale-105"
                />
              </div>
              <div className="relative overflow-hidden">
                <span className="absolute left-4 top-4 z-10 rounded-full bg-lilac-700 px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-white">
                  After
                </span>
                <Image
                  src={result.after}
                  alt={`${result.title} after cleaning`}
                  width={520}
                  height={430}
                  className="h-full min-h-[220px] w-full object-cover transition duration-500 hover:scale-105"
                />
              </div>
            </div>
            <div className="p-6">
              <h3 className="text-xl font-black tracking-[-0.03em] text-ink-900">
                {result.title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-ink-600">{result.caption}</p>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
