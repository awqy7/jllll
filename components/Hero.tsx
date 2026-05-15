"use client";

import Image from "next/image";
import { ArrowRight, BadgeCheck, MessageCircleMore, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { siteConfig } from "@/config/site";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export function Hero() {
  const bookingLink = buildWhatsAppLink(siteConfig.defaultMessages.hero);

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-hero-radial pb-20 pt-40 sm:pb-24 sm:pt-44 lg:min-h-screen lg:pb-28"
    >
      <div className="pointer-events-none absolute left-[-8rem] top-40 h-72 w-72 rounded-full bg-lilac-300/25 blur-3xl" />
      <div className="pointer-events-none absolute right-[-6rem] top-24 h-80 w-80 rounded-full bg-lilac-600/[0.15] blur-3xl" />

      <div className="container-shell relative grid items-center gap-12 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <span className="eyebrow">
            <Sparkles className="h-4 w-4" />
            Premium house cleaning in the United States
          </span>

          <h1 className="mt-6 max-w-5xl text-5xl font-black tracking-[-0.065em] text-ink-900 sm:text-6xl lg:text-7xl">
            Premium House Cleaning Made Simple
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-8 text-ink-600 sm:text-lg">
            Professional, reliable and modern cleaning services designed to make your home shine.
            Book directly through WhatsApp in seconds.
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <a href={bookingLink} target="_blank" rel="noreferrer" className="gradient-button">
              <MessageCircleMore className="h-5 w-5" />
              Book via WhatsApp
            </a>
            <a href="#results" className="ghost-button">
              See Before &amp; After
              <ArrowRight className="h-5 w-5" />
            </a>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {[
              "Fast quote request",
              "Premium presentation",
              "No complicated process"
            ].map((item) => (
              <div
                key={item}
                className="flex items-center gap-3 rounded-2xl border border-white/80 bg-white/70 px-4 py-4 shadow-card backdrop-blur"
              >
                <BadgeCheck className="h-5 w-5 shrink-0 text-lilac-700" />
                <span className="text-sm font-semibold text-ink-900">{item}</span>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.12, ease: "easeOut" }}
          className="relative"
        >
          <div className="glass-panel relative overflow-hidden p-4 sm:p-6">
            <div className="absolute inset-0 bg-gradient-to-br from-white/80 via-white/55 to-lilac-100/70" />
            <div className="relative overflow-hidden rounded-[1.75rem] border border-white/80 bg-white shadow-soft">
              <Image
                src="/images/hero-3d.png"
                alt="Premium 3D home cleaning illustration"
                width={1024}
                height={1024}
                priority
                className="h-auto w-full object-cover aspect-square"
              />
            </div>

            <div className="relative mt-5 grid gap-4 sm:grid-cols-2">
              <div className="premium-card p-5">
                <p className="text-sm font-semibold text-ink-600">Booking experience</p>
                <p className="mt-2 text-2xl font-black tracking-[-0.04em] text-ink-900">
                  WhatsApp-first
                </p>
              </div>
              <div className="premium-card p-5">
                <p className="text-sm font-semibold text-ink-600">Brand feeling</p>
                <p className="mt-2 text-2xl font-black tracking-[-0.04em] text-ink-900">
                  Clean. Luxe. Easy.
                </p>
              </div>
            </div>
          </div>

          <div className="absolute -bottom-6 -left-4 hidden rounded-[1.5rem] border border-white/90 bg-white/90 p-4 shadow-glow backdrop-blur md:block">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-lilac-700">New lead</p>
            <p className="mt-2 text-sm font-semibold text-ink-900">Quote request ready</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
