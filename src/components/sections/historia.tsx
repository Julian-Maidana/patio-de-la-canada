"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

export default function Historia() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="historia" className="py-20 lg:py-28 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={ref} className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span className="text-xs uppercase tracking-[0.2em] text-wine font-medium">Nuestra Historia</span>
            <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-serif text-carbon leading-tight">
              Más de 20 años haciendo lo que amamos
            </h2>
            <div className="mt-6 space-y-4 text-carbon/70 leading-relaxed">
              <p>
                Patio de la Cañada nació hace más de dos décadas con una idea simple:
                ofrecer la mejor carne argentina en un ambiente donde el tiempo se detiene.
              </p>
              <p>
                Distinguido entre los restaurantes emblemáticos de Córdoba, nuestro
                compromiso sigue siendo el mismo desde el primer día: fuego, calidad y
                atención personalizada.
              </p>
              <p>
                Cada corte que servimos cuenta una historia de tradición, de parrilleros
                que entienden el oficio, de productores locales que cuidan cada detalle.
              </p>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="relative"
          >
            <div className="aspect-[4/5] bg-wood/20 rounded-lg overflow-hidden">
              <div
                className="w-full h-full bg-cover bg-center"
                style={{
                  backgroundImage: "url('/images/historia.jpg')",
                  backgroundColor: "#e8ddd0",
                }}
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
