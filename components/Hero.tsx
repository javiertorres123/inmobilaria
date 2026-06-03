"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      className="
        relative
        h-screen
        bg-cover
        bg-center
        flex
        items-center
      "
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=2070&auto=format&fit=crop')",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="max-w-3xl"
        >
          <p className="uppercase tracking-[5px] text-sm text-white/70 mb-6">
            Inmobiliaria Premium
          </p>

          <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight mb-6">
            Encontrá la propiedad ideal para vos
          </h1>

          <p className="text-lg md:text-xl text-white/80 mb-10 max-w-2xl">
            Venta, alquiler e inversiones inmobiliarias con atención personalizada.
          </p>

          <div className="flex flex-wrap gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              className="
                bg-white
                text-black
                px-8
                py-4
                rounded-2xl
                font-semibold
              "
            >
              Ver propiedades
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              className="
                border
                border-white
                text-white
                px-8
                py-4
                rounded-2xl
              "
            >
              Tasar propiedad
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}