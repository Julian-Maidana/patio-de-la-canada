"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

export default function Contacto() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="contacto" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={ref} className="text-center mb-14">
          <span className="text-xs uppercase tracking-[0.2em] text-wine font-medium">Contacto</span>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-serif text-carbon leading-tight">
            Encontranos
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="aspect-[16/9] bg-wood/10 rounded-lg overflow-hidden">
              <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3405.1648469100915!2d-64.19277732439294!3d-31.409583974264805!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9432987eb8f00001%3A0xa107291688053a38!2sAv.%20Figueroa%20Alcorta%20360%2C%20X5000KFQ%20C%C3%B3rdoba!5e0!3m2!1ses-419!2sar!4v1783472054405!5m2!1ses-419!2sar"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Ubicación Patio de la Cañada"
          />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-sm font-semibold text-carbon uppercase tracking-widest mb-2">Dirección</h3>
              <p className="text-carbon/70">Av. Figueroa Alcorta 360</p>
              <p className="text-carbon/70">Córdoba Capital</p>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-carbon uppercase tracking-widest mb-2">Horarios</h3>
              <div className="text-carbon/70 space-y-1">
                <p>Martes a Domingo: 12:30 – 15:30 / 20:30 – 23:30</p>
                <p>Lunes: 20:30 – 23:30</p>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-carbon uppercase tracking-widest mb-2">Contacto</h3>
              <div className="space-y-2">
                <a href="tel:+543514270628" className="block text-carbon/70 hover:text-wine transition-colors">
                  📞 +54 351 427-0628
                </a>
                <a
                  href="https://wa.me/543514270628"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-carbon/70 hover:text-wine transition-colors"
                >
                  💬 WhatsApp
                </a>
                <a
                  href="https://instagram.com/patiodelacanada"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-carbon/70 hover:text-wine transition-colors"
                >
                  📷 Instagram
                </a>
                <a
                  href="https://www.facebook.com/p/Patio-De-La-Ca%C3%B1ada-100063801960359/?locale=es_LA"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-carbon/70 hover:text-wine transition-colors"
                >
                  👍 Facebook
                </a>
              </div>
            </div>

            <a
              href="https://maps.google.com/?q=Av.+Figueroa+Alcorta+360+Cordoba"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-6 py-3 border border-carbon/20 text-carbon/80 font-medium rounded hover:bg-carbon/5 transition-colors text-sm uppercase tracking-widest"
            >
              Cómo llegar
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
