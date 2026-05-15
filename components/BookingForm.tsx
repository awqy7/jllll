"use client";

import { FormEvent, useState } from "react";
import { CalendarDays, MessageCircleMore, SendHorizontal } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { siteConfig } from "@/config/site";
import { buildWhatsAppLink } from "@/lib/whatsapp";

type QuoteFormState = {
  fullName: string;
  phoneNumber: string;
  city: string;
  service: string;
  bedrooms: string;
  bathrooms: string;
  preferredDate: string;
  notes: string;
};

const initialState: QuoteFormState = {
  fullName: "",
  phoneNumber: "",
  city: "",
  service: siteConfig.services[0]?.title ?? "Standard Cleaning",
  bedrooms: "",
  bathrooms: "",
  preferredDate: "",
  notes: ""
};

export function BookingForm() {
  const [formData, setFormData] = useState<QuoteFormState>(initialState);

  function updateField<Key extends keyof QuoteFormState>(field: Key, value: QuoteFormState[Key]) {
    setFormData((current) => ({
      ...current,
      [field]: value
    }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const message = `Hi, my name is ${formData.fullName}. I would like to request a quote for ${formData.service}.
Phone: ${formData.phoneNumber}
City: ${formData.city}
Bedrooms: ${formData.bedrooms}
Bathrooms: ${formData.bathrooms}
Preferred date: ${formData.preferredDate}
Additional notes: ${formData.notes || "No additional notes."}`;

    window.open(buildWhatsAppLink(message), "_blank", "noopener,noreferrer");
  }

  return (
    <section id="quote" className="scroll-margin section-shell pt-0">
      <div className="grid gap-8 lg:grid-cols-[0.92fr_1.08fr] lg:items-start">
        <div className="lg:sticky lg:top-32">
          <SectionHeading
            eyebrow={
              <>
                <CalendarDays className="h-4 w-4" />
                Quick quote
              </>
            }
            title="Turn interest into a WhatsApp conversation instantly."
            description="This form does not save data or use a database. It simply formats the lead details into a clear WhatsApp message and opens the chat."
          />

          <div className="mt-8 rounded-[1.75rem] border border-lilac-100 bg-white/80 p-6 shadow-card backdrop-blur">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-lilac-100 text-lilac-700">
              <MessageCircleMore className="h-6 w-6" />
            </div>
            <h3 className="mt-5 text-xl font-black tracking-[-0.03em] text-ink-900">
              Lead capture without backend
            </h3>
            <p className="mt-3 text-sm leading-7 text-ink-600">
              Perfect for a first version: fast to launch, easy to maintain and focused on direct
              conversion.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="glass-panel p-5 sm:p-7 lg:p-8">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="fullName" className="field-label">
                Full Name
              </label>
              <input
                id="fullName"
                type="text"
                required
                value={formData.fullName}
                onChange={(event) => updateField("fullName", event.target.value)}
                className="field-input"
                placeholder="Jane Smith"
              />
            </div>

            <div>
              <label htmlFor="phoneNumber" className="field-label">
                Phone Number
              </label>
              <input
                id="phoneNumber"
                type="tel"
                required
                value={formData.phoneNumber}
                onChange={(event) => updateField("phoneNumber", event.target.value)}
                className="field-input"
                placeholder="+1 (555) 000-0000"
              />
            </div>

            <div>
              <label htmlFor="city" className="field-label">
                City
              </label>
              <input
                id="city"
                type="text"
                required
                value={formData.city}
                onChange={(event) => updateField("city", event.target.value)}
                className="field-input"
                placeholder="Orlando, FL"
              />
            </div>

            <div>
              <label htmlFor="service" className="field-label">
                Type of Service
              </label>
              <select
                id="service"
                required
                value={formData.service}
                onChange={(event) => updateField("service", event.target.value)}
                className="field-input"
              >
                {siteConfig.services.map((service) => (
                  <option key={service.title} value={service.title}>
                    {service.title}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="bedrooms" className="field-label">
                Number of Bedrooms
              </label>
              <input
                id="bedrooms"
                type="number"
                min="0"
                required
                value={formData.bedrooms}
                onChange={(event) => updateField("bedrooms", event.target.value)}
                className="field-input"
                placeholder="3"
              />
            </div>

            <div>
              <label htmlFor="bathrooms" className="field-label">
                Number of Bathrooms
              </label>
              <input
                id="bathrooms"
                type="number"
                min="0"
                required
                value={formData.bathrooms}
                onChange={(event) => updateField("bathrooms", event.target.value)}
                className="field-input"
                placeholder="2"
              />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="preferredDate" className="field-label">
                Preferred Date
              </label>
              <input
                id="preferredDate"
                type="date"
                required
                value={formData.preferredDate}
                onChange={(event) => updateField("preferredDate", event.target.value)}
                className="field-input"
              />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="notes" className="field-label">
                Additional Notes
              </label>
              <textarea
                id="notes"
                rows={5}
                value={formData.notes}
                onChange={(event) => updateField("notes", event.target.value)}
                className="field-input resize-none"
                placeholder="Tell us anything useful about the home, urgency, pets or access details."
              />
            </div>
          </div>

          <button type="submit" className="gradient-button mt-6 w-full sm:w-auto">
            <SendHorizontal className="h-5 w-5" />
            Send quote request on WhatsApp
          </button>
        </form>
      </div>
    </section>
  );
}
