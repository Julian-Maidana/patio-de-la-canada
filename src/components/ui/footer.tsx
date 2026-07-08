const footerLinks = [
  { label: "Inicio", href: "#hero" },
  { label: "Nuestra Historia", href: "#historia" },
  { label: "La Parrilla", href: "#parrilla" },
  { label: "Especialidades", href: "#especialidades" },
  { label: "Galería", href: "#galeria" },
  { label: "Reservas", href: "#reservas" },
  { label: "Eventos", href: "#eventos" },
  { label: "Contacto", href: "#contacto" },
];

export default function Footer() {
  return (
    <footer className="bg-carbon text-white/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <h3 className="text-2xl font-serif text-white mb-4">Patio de la Cañada</h3>
            <p className="text-sm text-white/60 leading-relaxed">
              Más de 20 años compartiendo la mejor carne argentina,
              el mejor vino y momentos inolvidables en Córdoba Capital.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-widest mb-4">Enlaces</h4>
            <ul className="space-y-2">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-sm text-white/60 hover:text-gold transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-widest mb-4">Horarios</h4>
            <div className="text-sm text-white/60 space-y-1">
              <p className="mt-2">Lunes</p>
              <p>20:30 – 23:30</p>
              
              <p>Martes a Domingo</p>
              <p>12:30 – 15:30</p>
              <p>20:30 – 23:30</p>
            </div>
            <div className="mt-4">
              <p className="text-sm text-white/60">Av. Figueroa Alcorta 360</p>
              <p className="text-sm text-white/60">Córdoba Capital</p>
            </div>
            <div className="flex gap-4 mt-4">
              <a href="https://www.instagram.com/patiodelacanada/?hl=es" target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-gold transition-colors" aria-label="Instagram">
                <InstagramIcon />
              </a>
              <a href="https://www.facebook.com/p/Patio-De-La-Ca%C3%B1ada-100063801960359/?locale=es_LA" target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-gold transition-colors" aria-label="Facebook">
                <FacebookIcon />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-10 pt-8 text-center text-sm text-white/40">
          <p>&copy; {new Date().getFullYear()} Patio de la Cañada. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}

function InstagramIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}
