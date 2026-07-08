import Hero from "@/components/sections/hero";
import Historia from "@/components/sections/historia";
import Parrilla from "@/components/sections/parrilla";
import Especialidades from "@/components/sections/especialidades";
import Experiencia from "@/components/sections/experiencia";
import Galeria from "@/components/sections/galeria";
import Opiniones from "@/components/sections/opiniones";
import Reservas from "@/components/sections/reservas";
import Eventos from "@/components/sections/eventos";
import Contacto from "@/components/sections/contacto";

export default function Home() {
  return (
    <>
      <Hero />
      <Historia />
      <Parrilla />
      <Especialidades />
      <Experiencia />
      <Galeria />
      <Opiniones />
      <Reservas />
      <Eventos />
      <Contacto />
    </>
  );
}
