"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const eventTypes = [
  "Cumpleaños", "Empresas", "Grupos", "Turistas", "Reuniones familiares",
];

export default function Eventos() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="eventos" className="py-20 lg:py-28 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={ref} className="text-center max-w-2xl mx-auto">
          <span className="text-xs uppercase tracking-[0.2em] text-wine font-medium">Eventos</span>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-serif text-carbon leading-tight">
            Celebra con nosotros
          </h2>
          <p className="mt-4 text-carbon/60">
            Patio de la Cañada es el lugar ideal para tus eventos especiales.
            Contanos qué necesitás y armamos una experiencia a tu medida.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-10 flex flex-wrap justify-center gap-3"
        >
          {eventTypes.map((t) => (
            <span
              key={t}
              className="px-5 py-2.5 text-sm border border-carbon/20 rounded-full text-carbon/70"
            >
              {t}
            </span>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-10"
        >
          <a
            href="https://wa.me/54351XXXXXXX?text=Hola%20quisiera%20informaci%C3%B3n%20sobre%20eventos"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-3.5 bg-wine text-white font-medium rounded hover:bg-wine-light transition-colors text-sm uppercase tracking-widest"
          >
            Solicitar Información
          </a>
        </motion.div>
      </div>
    </section>
  );
}
