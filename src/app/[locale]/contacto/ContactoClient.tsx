"use client";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ContactoSection from "@/components/sections/ContactoSection";

/** /contacto: el mismo bloque de contacto de la home, como página propia, con el header y el footer del sitio. */
export default function ContactoClient() {
  return (
    <>
      <Navbar />
      <main>
        <ContactoSection id="formulario" asPage />
      </main>
      <Footer />
    </>
  );
}
