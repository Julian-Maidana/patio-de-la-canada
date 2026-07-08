"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section id="hero" className="relative h-screen w-full overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('/images/hero-bg.jpg')",
          backgroundColor: "#1a1a1a",
        }}
      />
      <div className="absolute inset-0 bg-black/60" />
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif text-white max-w-4xl leading-tight"
        >
          La esencia de la parrilla argentina en Córdoba
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
          className="mt-6 text-lg sm:text-xl text-white/80 max-w-xl"
        >
          Más de 20 años compartiendo la mejor carne, el mejor vino y momentos inolvidables.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
          className="mt-10 flex flex-col sm:flex-row gap-4"
        >
          <a
            href="#reservas"
            className="px-8 py-3.5 bg-wine text-white font-medium rounded hover:bg-wine-light transition-colors text-sm uppercase tracking-widest"
          >
            Reservar Mesa
          </a>
          <a
            href="#especialidades"
            className="px-8 py-3.5 border border-white/30 text-white font-medium rounded hover:bg-white/10 transition-colors text-sm uppercase tracking-widest"
          >
            Ver Carta
          </a>
        </motion.div>
      </div>
    </section>
  );
}
