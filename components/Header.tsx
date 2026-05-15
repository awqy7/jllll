"use client";

import { Menu, Sparkles, X } from "lucide-react";
import { useState } from "react";
import { siteConfig } from "@/config/site";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const bookingLink = buildWhatsAppLink(siteConfig.defaultMessages.hero);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">
      <div className="container-shell">
        <div className="rounded-full border border-white/80 bg-white/80 px-4 py-3 shadow-soft backdrop-blur-xl sm:px-5">
          <div className="flex items-center justify-between gap-4">
            <a href="#home" className="flex items-center gap-3" aria-label="Dry Luxe Cleaning home">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-lilac-400 to-lilac-700 text-white shadow-glow">
                <Sparkles className="h-5 w-5" />
              </span>
              <span className="hidden text-base font-black tracking-[-0.03em] text-ink-900 sm:block">
                {siteConfig.companyName}
              </span>
            </a>

            <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary navigation">
              {siteConfig.navigation.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-sm font-semibold text-ink-600 transition hover:text-lilac-700"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="hidden items-center gap-3 lg:flex">
              <a
                href={bookingLink}
                target="_blank"
                rel="noreferrer"
                className="gradient-button px-5 py-3"
              >
                Book via WhatsApp
              </a>
            </div>

            <button
              type="button"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-lilac-100 bg-white text-lilac-700 shadow-card lg:hidden"
              aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
              onClick={() => setIsOpen((current) => !current)}
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>

          {isOpen ? (
            <div className="mt-4 border-t border-soft-200 pt-4 lg:hidden">
              <nav className="grid gap-2" aria-label="Mobile navigation">
                {siteConfig.navigation.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className="rounded-2xl px-4 py-3 text-sm font-semibold text-ink-600 transition hover:bg-lilac-50 hover:text-lilac-700"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
              <a
                href={bookingLink}
                target="_blank"
                rel="noreferrer"
                className="gradient-button mt-4 w-full"
              >
                Book via WhatsApp
              </a>
            </div>
          ) : null}
        </div>
      </div>
    </header>
  );
}
