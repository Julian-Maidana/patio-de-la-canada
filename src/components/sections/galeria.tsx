"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const images = [
  { src: "/images/gallery-1.jpg", span: "row-span-2" },
  { src: "/images/gallery-2.jpg", span: "" },
  { src: "/images/gallery-3.jpg", span: "" },
  { src: "/images/gallery-4.jpg", span: "col-span-2" },
  { src: "/images/gallery-5.jpg", span: "" },
  { src: "/images/gallery-6.jpg", span: "row-span-2" },
  { src: "/images/gallery-7.jpg", span: "" },
  { src: "/images/gallery-8.jpg", span: "" },
];

export default function Galeria() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="galeria" className="py-20 lg:py-28 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={ref} className="text-center mb-14">
          <span className="text-xs uppercase tracking-[0.2em] text-wine font-medium">Galería</span>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-serif text-carbon leading-tight">
            Momentos que inspiran
          </h2>
        </div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[200px]"
        >
          {images.map((img, i) => (
            <motion.div
              key={img.src}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`${img.span} overflow-hidden rounded-lg bg-wood/10`}
            >
              <div
                className="w-full h-full bg-cover bg-center transition-transform duration-500 hover:scale-110"
                style={{
                  backgroundImage: `url('${img.src}')`,
                  backgroundColor: "#d4c5b0",
                }}
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
