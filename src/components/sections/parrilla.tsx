"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

export default function Parrilla() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="parrilla" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={ref} className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="order-2 lg:order-1"
          >
            <div className="aspect-[4/5] bg-wood/10 rounded-lg overflow-hidden">
              <div
                className="w-full h-full bg-cover bg-center"
                style={{
                  backgroundImage: "url('/images/parrilla.jpg')",
                  backgroundColor: "#d4c5b0",
                }}
              />
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="order-1 lg:order-2"
          >
            <span className="text-xs uppercase tracking-[0.2em] text-wine font-medium">La Parrilla</span>
            <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-serif text-carbon leading-tight">
              El fuego es nuestro secreto
            </h2>
            <div className="mt-6 space-y-4 text-carbon/70 leading-relaxed">
              <p>
                En Patio de la Cañada el fuego no es solo una herramienta: es el alma
                de cada plato. Nuestros parrilleros dominan el arte de las brasas con
                una pasión que se transmite en cada bocado.
                <br />
                Trabajamos con los mejores cortes argentinos, seleccionados
                cuidadosamente de productores locales que comparten nuestra filosofía
                de calidad.
                <br />
                Bife de chorizo, vacío, entraña, achuras... cada corte tiene su punto
                exacto, su tiempo justo sobre la parrilla.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
