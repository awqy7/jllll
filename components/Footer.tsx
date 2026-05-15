import { MessageCircleMore, Sparkles } from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export function Footer() {
  const whatsappLink = buildWhatsAppLink(siteConfig.defaultMessages.floating);

  return (
    <footer className="border-t border-white/80 bg-white/70">
      <div className="container-shell grid gap-10 py-12 md:grid-cols-[1.25fr_0.75fr_0.75fr]">
        <div>
          <a href="#home" className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-lilac-400 to-lilac-700 text-white shadow-glow">
              <Sparkles className="h-5 w-5" />
            </span>
            <span className="text-lg font-black tracking-[-0.03em] text-ink-900">
              {siteConfig.companyName}
            </span>
          </a>
          <p className="mt-5 max-w-md text-sm leading-7 text-ink-600">
            Premium residential cleaning landing page focused on clarity, trust and direct
            WhatsApp conversion.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-black uppercase tracking-[0.18em] text-lilac-700">
            Quick Links
          </h3>
          <div className="mt-5 grid gap-3">
            {siteConfig.navigation.slice(0, 5).map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-semibold text-ink-600 transition hover:text-lilac-700"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-black uppercase tracking-[0.18em] text-lilac-700">
            Connect
          </h3>
          <div className="mt-5 grid gap-3">
            <a
              href={whatsappLink}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-ink-600 transition hover:text-lilac-700"
            >
              <MessageCircleMore className="h-4 w-4" />
              WhatsApp
            </a>
            {siteConfig.socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                className="text-sm font-semibold text-ink-600 transition hover:text-lilac-700"
              >
                {social.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-soft-200">
        <div className="container-shell flex flex-col gap-3 py-5 text-sm font-semibold text-ink-600 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {siteConfig.companyName}. All rights reserved.</p>
          <p>Built for premium lead generation and direct booking.</p>
        </div>
      </div>
    </footer>
  );
}
