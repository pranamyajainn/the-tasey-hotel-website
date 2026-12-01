"use client";

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Overview from "@/components/Overview";
import Excursions from "@/components/Excursions";
import Rooms from "@/components/Rooms";
import Dining from "@/components/Dining";
import Celebrations from "@/components/Celebrations";
import Gallery from "@/components/Gallery";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import { eglobeBookingUrl } from "@/lib/site";

export default function Home() {
  const handleOpenBooking = (data?: string | { category?: string; checkIn?: string; checkOut?: string; guests?: string }) => {
    const details = typeof data === "string" ? { category: data } : data ?? {};
    // Same tab: new-tab pop-ups are blocked in some browsers (WhatsApp/Instagram in-app ones).
    window.location.assign(eglobeBookingUrl(details));
  };

  return (
    <main id="main" className="min-h-screen bg-[#FDFBF7] text-[#011A51] flex flex-col selection:bg-[#A95A01] selection:text-white">
      {/* Navbar */}
      <Navbar onOpenBooking={handleOpenBooking} />

      {/* Hero Section with Quick Availability Bar */}
      <Hero onOpenBooking={handleOpenBooking} />

      {/* Overview */}
      <Overview />

      {/* Rooms and suites */}
      <Rooms onOpenBooking={handleOpenBooking} />

      {/* Dining */}
      <Dining />

      {/* Events */}
      <Celebrations />

      {/* Excursions */}
      <Excursions />

      {/* Photo gallery */}
      <Gallery />

      {/* Footer */}
      <Footer />

      {/* Persistent call and WhatsApp shortcuts */}
      <FloatingWhatsApp />
    </main>
  );
}

