import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Services } from "@/components/Services";
import { BeforeAfter } from "@/components/BeforeAfter";
import { HowItWorks } from "@/components/HowItWorks";
import { Testimonials } from "@/components/Testimonials";
import { BookingForm } from "@/components/BookingForm";
import { FinalCTA } from "@/components/FinalCTA";
import { Footer } from "@/components/Footer";
import { FloatingWhatsAppButton } from "@/components/FloatingWhatsAppButton";

export default function HomePage() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-soft-100 text-ink-900">
      <Header />
      <Hero />
      <About />
      <Services />
      <BeforeAfter />
      <HowItWorks />
      <Testimonials />
      <BookingForm />
      <FinalCTA />
      <Footer />
      <FloatingWhatsAppButton />
    </main>
  );
}
