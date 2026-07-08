"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const categories = [
  "Familias", "Amigos", "Parejas", "Turistas", "Reuniones",
];

export default function Experiencia() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={ref} className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="aspect-[4/3] bg-wood/10 rounded-lg overflow-hidden">
              <div
                className="w-full h-full bg-cover bg-center"
                style={{
                  backgroundImage: "url('/images/salon.jpg')",
                  backgroundColor: "#d4c5b0",
                }}
              />
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          >
            <span className="text-xs uppercase tracking-[0.2em] text-wine font-medium">La Experiencia</span>
            <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-serif text-carbon leading-tight">
              Un ambiente para disfrutar sin apuros
            </h2>
            <p className="mt-6 text-carbon/70 leading-relaxed">
              Cada rincón de Patio de la Cañada está pensado para que te sientas
              como en casa. La luz cálida, la madera, el sonido de fondo de la
              parrilla y el bullicio de las mesas crean el escenario perfecto para
              una velada inolvidable.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {categories.map((cat) => (
                <span
                  key={cat}
                  className="px-4 py-2 text-sm border border-carbon/20 rounded-full text-carbon/70"
                >
                  {cat}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
