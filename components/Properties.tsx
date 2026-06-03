"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const properties = [
  {
    id: 1,
    image:
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=2070&auto=format&fit=crop",
    price: "USD 250.000",
    title: "Casa moderna en Palermo",
    location: "Buenos Aires, Argentina",
    beds: 4,
    baths: 3,
    meters: 240,
  },
  {
    id: 2,
    image:
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2070&auto=format&fit=crop",
    price: "USD 180.000",
    title: "Departamento premium",
    location: "Puerto Madero, Argentina",
    beds: 3,
    baths: 2,
    meters: 160,
  },
  {
    id: 3,
    image:
      "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?q=80&w=2070&auto=format&fit=crop",
    price: "USD 320.000",
    title: "Residencia de lujo",
    location: "Nordelta, Argentina",
    beds: 5,
    baths: 4,
    meters: 400,
  },
];

export default function Properties() {
    return (
      <section className="py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          {/* Header */}
          <div className="flex items-end justify-between mb-14">
            <div>
              <p className="uppercase tracking-[4px] text-sm text-gray-500 mb-3">
                Propiedades
              </p>

              <h2 className="text-4xl md:text-5xl font-bold">
                Destacadas
              </h2>
            </div>

            <button className="hidden md:block border border-black px-6 py-3 rounded-2xl hover:bg-black hover:text-white transition">
              Ver todas
            </button>
          </div>

        {/* Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {properties.map((property) => (
            <motion.div
              key={property.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="
                group
                bg-white
                rounded-3xl
                overflow-hidden
                shadow-lg
                hover:-translate-y-2
                transition
                duration-300
              "
            >
              {/* Image */}
              <div className="relative overflow-hidden">
                <Image
  src={property.image}
  alt={property.title}
  width={800}
  height={600}
  className="
    h-[320px]
    w-full
    object-cover
    group-hover:scale-110
    transition
    duration-700
  "
/>

                <div className="absolute top-4 left-4 bg-white text-black px-4 py-2 rounded-full text-sm font-semibold">
                  En venta
                </div>
              </div>

              {/* Content */}
              <div className="p-7">
                <h3 className="text-3xl font-bold mb-2">
                  {property.price}
                </h3>

                <p className="text-xl font-semibold mb-2">
                  {property.title}
                </p>

                <p className="text-gray-500 mb-6">
                  {property.location}
                </p>

                {/* Specs */}
                <div className="flex gap-6 text-sm text-gray-600 mb-8">
                  <span>{property.beds} hab</span>
                  <span>{property.baths} baños</span>
                  <span>{property.meters} m²</span>
                </div>

                <button className="w-full bg-black text-white py-4 rounded-2xl hover:bg-gray-800 transition">
                  Ver propiedad
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}