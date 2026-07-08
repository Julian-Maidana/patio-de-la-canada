"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const especialidades = [
  { name: "Bife de Chorizo", image: "/images/bife.jpg" },
  { name: "Vacío", image: "/images/vacio.jpg" },
  { name: "Entraña", image: "/images/entrana.jpg" },
  { name: "Achuras", image: "/images/achuras.jpg" },
  { name: "Cabrito", image: "/images/cabrito.jpg" },
  { name: "Parrillada", image: "/images/parrillada.jpg" },
  { name: "Pastas", image: "/images/pastas.jpg" },
  { name: "Entradas", image: "/images/entradas.jpg" },
];

export default function Especialidades() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="especialidades" className="py-20 lg:py-28 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={ref} className="text-center mb-14">
          <span className="text-xs uppercase tracking-[0.2em] text-wine font-medium">Especialidades</span>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-serif text-carbon leading-tight">
            Nuestra Carta
          </h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {especialidades.map((item, i) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1, ease: "easeOut" }}
              className="group relative aspect-square overflow-hidden rounded-lg bg-wood/10 cursor-pointer"
            >
              <div
                className="w-full h-full bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                style={{
                  backgroundImage: `url('${item.image}')`,
                  backgroundColor: "#d4c5b0",
                }}
              />
              <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors" />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-white font-serif text-lg sm:text-xl tracking-wide">
                  {item.name}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
