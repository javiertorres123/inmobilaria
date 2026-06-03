"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header
      className="
        fixed
        top-0
        left-0
        w-full
        z-50
        bg-white/10
        backdrop-blur-md
        border-b
        border-white/10
      "
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <h1 className="text-2xl font-bold text-white">
          INMOBILIARIA
        </h1>

        {/* Desktop Menu */}
        <nav className="hidden md:flex gap-8 text-white font-medium">
          <a href="#" className="hover:text-gray-300 transition">
            Inicio
          </a>

          <a href="#" className="hover:text-gray-300 transition">
            Propiedades
          </a>

          <a href="#" className="hover:text-gray-300 transition">
            Servicios
          </a>

          <a href="#" className="hover:text-gray-300 transition">
            Nosotros
          </a>

          <a href="#" className="hover:text-gray-300 transition">
            Contacto
          </a>
        </nav>

        {/* Desktop Button */}
        <button
          className="
            hidden
            md:block
            bg-white
            text-black
            px-5
            py-2
            rounded-2xl
            font-semibold
            hover:scale-105
            transition
          "
        >
          Contactar
        </button>

        {/* Mobile Button */}
        <button
          className="md:hidden text-white"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={32} /> : <Menu size={32} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div
          className="
            md:hidden
            bg-black
            text-white
            px-6
            py-8
            flex
            flex-col
            gap-6
            text-lg
          "
        >
          <a href="#">Inicio</a>
          <a href="#">Propiedades</a>
          <a href="#">Servicios</a>
          <a href="#">Nosotros</a>
          <a href="#">Contacto</a>

          <button
            className="
              mt-4
              bg-white
              text-black
              py-3
              rounded-2xl
              font-semibold
            "
          >
            Contactar
          </button>
        </div>
      )}
    </header>
  );
}