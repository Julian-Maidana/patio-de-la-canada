"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

const links = [
  { label: "Inicio", href: "#hero" },
  { label: "Nuestra Historia", href: "#historia" },
  { label: "La Parrilla", href: "#parrilla" },
  { label: "Carta", href: "#especialidades" },
  { label: "Galería", href: "#galeria" },
  { label: "Reservas", href: "#reservas" },
  { label: "Eventos", href: "#eventos" },
  { label: "Contacto", href: "#contacto" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-black/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <a href="#hero" className="text-xl lg:text-2xl font-serif text-wine tracking-wide">
            Patio de la Cañada
          </a>

          <nav className="hidden lg:flex items-center gap-6">
            {links.slice(0, -1).map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-carbon/80 hover:text-wine transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#reservas"
              className="ml-2 px-5 py-2.5 bg-wine text-white text-sm font-medium rounded hover:bg-wine-light transition-colors"
            >
              Reservar
            </a>
          </nav>

          <button
            onClick={() => setOpen(!open)}
            className="lg:hidden flex flex-col gap-1.5 p-2"
            aria-label="Menú"
          >
            <span className={cn("block w-6 h-0.5 bg-carbon transition-transform", open && "rotate-45 translate-y-2")} />
            <span className={cn("block w-6 h-0.5 bg-carbon transition-opacity", open && "opacity-0")} />
            <span className={cn("block w-6 h-0.5 bg-carbon transition-transform", open && "-rotate-45 -translate-y-2")} />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden overflow-hidden bg-white border-t border-black/5"
          >
            <div className="px-4 py-4 flex flex-col gap-3">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="text-sm text-carbon/80 hover:text-wine transition-colors py-1"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
