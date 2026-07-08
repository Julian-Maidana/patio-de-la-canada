"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const testimonios = [
  { text: "Una de las mejores parrillas de Córdoba.", author: "María G." },
  { text: "La atención fue impecable.", author: "Carlos R." },
  { text: "La carne estaba espectacular.", author: "Lucía M." },
  { text: "Vale cada peso.", author: "Andrés P." },
  { text: "Volveremos.", author: "Familia López" },
];

export default function Opiniones() {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((c) => (c + 1) % testimonios.length);

  return (
    <section className="py-20 lg:py-28 bg-carbon text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <span className="text-xs uppercase tracking-[0.2em] text-gold font-medium">Opiniones</span>
        <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-serif leading-tight">
          Lo que dicen nuestros comensales
        </h2>

        <div className="mt-14 relative h-32" onClick={next}>
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="absolute inset-0 flex flex-col items-center justify-center cursor-pointer"
            >
              <p className="text-xl sm:text-2xl lg:text-3xl font-serif text-white/90 italic max-w-2xl">
                &ldquo;{testimonios[current].text}&rdquo;
              </p>
              <p className="mt-4 text-sm text-white/50">{testimonios[current].author}</p>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex justify-center gap-2 mt-6">
          {testimonios.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`w-2 h-2 rounded-full transition-colors ${
                i === current ? "bg-gold" : "bg-white/20"
              }`}
              aria-label={`Opinión ${i + 1}`}
            />
          ))}
        </div>

        <div className="mt-10 inline-flex items-center gap-3 px-6 py-3 border border-white/20 rounded-full text-sm text-white/70">
          <span className="text-gold font-semibold">★ 4.8</span>
          <span className="w-px h-4 bg-white/20" />
          <span>Google Reviews</span>
        </div>
      </div>
    </section>
  );
}
