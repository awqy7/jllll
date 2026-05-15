import {
  Bath,
  BriefcaseBusiness,
  CalendarCheck2,
  House,
  Sparkles,
  SprayCan,
  Star,
  TimerReset,
  ShieldCheck,
  WandSparkles,
  MoveRight,
  Building2,
  MessageCircleMore,
  BedDouble
} from "lucide-react";

export const siteConfig = {
  companyName: "Dry Luxe Cleaning",
  whatsappNumber: "15550000000",
  defaultMessages: {
    hero:
      "Hi! I would like to learn more about Dry Luxe Cleaning house cleaning services.",
    finalCta:
      "Hi! I am ready to request a cleaning quote from Dry Luxe Cleaning.",
    floating:
      "Hi! I would like to book a cleaning service."
  },
  navigation: [
    { label: "Why Us", href: "#why-us" },
    { label: "Services", href: "#services" },
    { label: "Results", href: "#results" },
    { label: "How It Works", href: "#how-it-works" },
    { label: "Testimonials", href: "#testimonials" },
    { label: "Get a Quote", href: "#quote" }
  ],
  highlights: [
    {
      title: "Trusted Professionals",
      description:
        "Reliable cleaners focused on careful, respectful and consistent service.",
      icon: ShieldCheck
    },
    {
      title: "Flexible Scheduling",
      description:
        "Cleaning appointments designed to fit busy households and rental turnovers.",
      icon: CalendarCheck2
    },
    {
      title: "Premium Quality",
      description:
        "A polished standard for kitchens, bathrooms, bedrooms and living spaces.",
      icon: Sparkles
    },
    {
      title: "Attention to Detail",
      description:
        "We focus on the small finishes that make a space feel truly refreshed.",
      icon: WandSparkles
    },
    {
      title: "Fast Booking",
      description:
        "Request a quote in seconds through a simple WhatsApp conversation.",
      icon: TimerReset
    },
    {
      title: "Before & After Results",
      description:
        "Visual transformation that communicates care, consistency and trust.",
      icon: Star
    }
  ],
  services: [
    {
      title: "Standard Cleaning",
      description:
        "Routine home maintenance cleaning to keep your space fresh and guest-ready.",
      icon: House,
      image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800&q=80"
    },
    {
      title: "Deep Cleaning",
      description:
        "A more detailed reset for kitchens, bathrooms, surfaces and overlooked zones.",
      icon: SprayCan,
      image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=800&q=80"
    },
    {
      title: "Move In / Move Out Cleaning",
      description:
        "Detailed cleaning for transitions, handovers and a clean first impression.",
      icon: MoveRight,
      image: "https://images.unsplash.com/photo-1528699633788-424224dc89b5?w=800&q=80"
    },
    {
      title: "Apartment Cleaning",
      description:
        "Efficient, premium cleaning tailored for modern apartments and condos.",
      icon: Building2,
      image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&q=80"
    },
    {
      title: "Airbnb Cleaning",
      description:
        "Fast-turnaround cleaning support designed for short-term rental readiness.",
      icon: BedDouble,
      image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80"
    },
    {
      title: "Light Office Cleaning",
      description:
        "Polished light commercial care for reception areas, desks and shared spaces.",
      icon: BriefcaseBusiness,
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80"
    }
  ],
  results: [
    {
      title: "Kitchen Refresh",
      before: "/images/before_kitchen.png",
      after: "/images/after_kitchen.png",
      caption: "Counters, sink area and visual clutter transformed."
    },
    {
      title: "Living Room Reset",
      before: "/images/before_living.png",
      after: "/images/after_living.png",
      caption: "A calmer, brighter and more polished daily space."
    },
    {
      title: "Bathroom Detail",
      before: "/images/before_bathroom.png",
      after: "/images/after_bathroom.png",
      caption: "A cleaner, spa-like finish with elevated presentation."
    }
  ],
  steps: [
    {
      title: "Choose your service",
      description: "Select the cleaning type that best matches your need.",
      icon: Sparkles
    },
    {
      title: "Send us a message",
      description: "Use WhatsApp or the quote form to start the conversation.",
      icon: MessageCircleMore
    },
    {
      title: "Schedule your cleaning",
      description: "Share your preferred date and service details.",
      icon: CalendarCheck2
    },
    {
      title: "Enjoy your clean space",
      description: "Relax while your home feels refreshed and beautifully reset.",
      icon: Star
    }
  ],
  testimonials: [
    {
      quote:
        "Dry Luxe Cleaning made the entire booking process simple. The result felt polished, calm and genuinely premium.",
      name: "Emily R.",
      role: "Homeowner"
    },
    {
      quote:
        "I needed a reliable deep clean before guests arrived. The communication was fast and the finish was excellent.",
      name: "Lauren M.",
      role: "Busy Professional"
    },
    {
      quote:
        "The attention to detail stood out immediately. My kitchen and bathrooms looked completely refreshed.",
      name: "Sophia T.",
      role: "Apartment Resident"
    },
    {
      quote:
        "As an Airbnb host, I care about consistency. This brand presentation feels exactly like the standard I want.",
      name: "Megan C.",
      role: "Short-Term Rental Host"
    }
  ],
  socialLinks: [
    { label: "Instagram", href: "#" },
    { label: "Facebook", href: "#" },
    { label: "TikTok", href: "#" }
  ]
} as const;
