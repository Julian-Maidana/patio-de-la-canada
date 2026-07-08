"use client";

import { useForm } from "react-hook-form";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

type FormData = {
  nombre: string;
  apellido: string;
  email: string;
  telefono: string;
  fecha: string;
  hora: string;
  personas: number;
  comentarios: string;
};

export default function Reservas() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>();

  const onSubmit = (data: FormData) => {
    const message = `Reserva - ${data.nombre} ${data.apellido} | ${data.fecha} ${data.hora} | ${data.personas} pers. | ${data.telefono}`;
    window.open(`https://wa.me/543514270628?text=${encodeURIComponent(message)}`, "_blank");
  };

  return (
    <section id="reservas" className="py-20 lg:py-28 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={ref} className="text-center mb-14">
          <span className="text-xs uppercase tracking-[0.2em] text-wine font-medium">Reservas</span>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-serif text-carbon leading-tight">
            Reservá tu mesa
          </h2>
          <p className="mt-4 text-carbon/60">
            Completá el formulario y te confirmaremos por WhatsApp.
          </p>
        </div>

        <motion.form
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-6"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-carbon/70 mb-1">Nombre</label>
              <input
                {...register("nombre", { required: "Requerido" })}
                className="w-full px-4 py-3 border border-carbon/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-wine/30 focus:border-wine bg-white"
              />
              {errors.nombre && <p className="text-xs text-red-500 mt-1">{errors.nombre.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-carbon/70 mb-1">Apellido</label>
              <input
                {...register("apellido", { required: "Requerido" })}
                className="w-full px-4 py-3 border border-carbon/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-wine/30 focus:border-wine bg-white"
              />
              {errors.apellido && <p className="text-xs text-red-500 mt-1">{errors.apellido.message}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-carbon/70 mb-1">Email</label>
              <input
                type="email"
                {...register("email", { required: "Requerido" })}
                className="w-full px-4 py-3 border border-carbon/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-wine/30 focus:border-wine bg-white"
              />
              {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-carbon/70 mb-1">Teléfono</label>
              <input
                type="tel"
                {...register("telefono", { required: "Requerido" })}
                className="w-full px-4 py-3 border border-carbon/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-wine/30 focus:border-wine bg-white"
              />
              {errors.telefono && <p className="text-xs text-red-500 mt-1">{errors.telefono.message}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-medium text-carbon/70 mb-1">Fecha</label>
              <input
                type="date"
                {...register("fecha", { required: "Requerido" })}
                className="w-full px-4 py-3 border border-carbon/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-wine/30 focus:border-wine bg-white"
              />
              {errors.fecha && <p className="text-xs text-red-500 mt-1">{errors.fecha.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-carbon/70 mb-1">Hora</label>
              <select
                {...register("hora", { required: "Requerido" })}
                className="w-full px-4 py-3 border border-carbon/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-wine/30 focus:border-wine bg-white"
              >
                <option value="">Seleccionar</option>
                <option value="12:30">12:30</option>
                <option value="13:00">13:00</option>
                <option value="13:30">13:30</option>
                <option value="14:00">14:00</option>
                <option value="14:30">14:30</option>
                <option value="15:00">15:00</option>
                <option value="20:30">20:30</option>
                <option value="21:00">21:00</option>
                <option value="21:30">21:30</option>
                <option value="22:00">22:00</option>
                <option value="22:30">22:30</option>
                <option value="23:00">23:00</option>
              </select>
              {errors.hora && <p className="text-xs text-red-500 mt-1">{errors.hora.message}</p>}
            </div>
            <div>
              <label className="block text-sm font-medium text-carbon/70 mb-1">Personas</label>
              <input
                type="number"
                min={1}
                max={20}
                {...register("personas", { required: "Requerido", min: { value: 1, message: "Mínimo 1" } })}
                className="w-full px-4 py-3 border border-carbon/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-wine/30 focus:border-wine bg-white"
              />
              {errors.personas && <p className="text-xs text-red-500 mt-1">{errors.personas.message}</p>}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-carbon/70 mb-1">Comentarios</label>
            <textarea
              rows={4}
              {...register("comentarios")}
              className="w-full px-4 py-3 border border-carbon/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-wine/30 focus:border-wine bg-white resize-none"
            />
          </div>

          <div className="text-center">
            <button
              type="submit"
              className="px-10 py-3.5 bg-wine text-white font-medium rounded hover:bg-wine-light transition-colors text-sm uppercase tracking-widest"
            >
              Reservar Mesa
            </button>
          </div>
        </motion.form>
      </div>
    </section>
  );
}
