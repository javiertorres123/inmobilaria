"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section className="py-32 bg-gray-100">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        {/* Image */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="relative"
        >
          <img
            src="https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=2070&auto=format&fit=crop"
            alt="About"
            className="rounded-3xl shadow-2xl h-[650px] w-full object-cover"
          />

          <div className="absolute -bottom-8 -right-8 bg-black text-white p-8 rounded-3xl shadow-2xl">
            <h3 className="text-4xl font-bold mb-2">10+</h3>
            <p className="text-white/70">
              Años de experiencia
            </p>
          </div>
        </motion.div>

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <p className="uppercase tracking-[4px] text-sm text-gray-500 mb-4">
            Nosotros
          </p>

          <h2 className="text-5xl font-bold leading-tight mb-8">
            Creamos experiencias inmobiliarias premium
          </h2>

          <p className="text-lg text-gray-600 mb-8 leading-relaxed">
            Nos especializamos en propiedades exclusivas,
            inversiones inmobiliarias y atención personalizada
            para clientes que buscan excelencia.
          </p>

          <div className="grid grid-cols-2 gap-8 mb-10">
            <div>
              <h3 className="text-4xl font-bold mb-2">500+</h3>
              <p className="text-gray-500">
                Propiedades vendidas
              </p>
            </div>

            <div>
              <h3 className="text-4xl font-bold mb-2">98%</h3>
              <p className="text-gray-500">
                Clientes satisfechos
              </p>
            </div>
          </div>

          <button className="bg-black text-white px-8 py-4 rounded-2xl hover:scale-105 transition">
            Conocer más
          </button>
        </motion.div>
      </div>
    </section>
  );
}