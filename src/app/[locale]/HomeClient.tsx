"use client";

import dynamic from "next/dynamic";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/sections/HeroSection";
import VideoBandSection from "@/components/sections/VideoBandSection";
import RecorridoSection from "@/components/sections/RecorridoSection";
import ServiciosSection from "@/components/sections/ServiciosSection";
import RubrosSection from "@/components/sections/RubrosSection";
import CompromisosSection from "@/components/sections/CompromisosSection";
import PricingSection from "@/components/sections/PricingSection";
import FAQSection from "@/components/sections/FAQSection";
import ContactoSection from "@/components/sections/ContactoSection";
import PartnersSection from "@/components/sections/PartnersSection";

/* Remotion sólo corre en el navegador. */
const PorDentroSection = dynamic(() => import("@/components/sections/PorDentroSection"), { ssr: false });

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <VideoBandSection />
        <RecorridoSection />
        <PorDentroSection />
        <ServiciosSection />
        <RubrosSection />
        <CompromisosSection />
        <PricingSection />
        <FAQSection />
        <ContactoSection />
        <PartnersSection />
      </main>
      <Footer />
    </>
  );
}
