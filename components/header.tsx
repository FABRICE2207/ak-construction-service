"use client"; // si Next.js 13 app router

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

const links = [
  { name: "Accueil", href: "/" },
  { name: "À propos de nous", href: "/apropos" },
  { name: "Nos services", href: "/services" },
  { name: "Nos projets", href: "/projet" },
  { name: "Contacter-nous", href: "/contact" },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed top-0 left-0 right-0 z-50">
      {/* Top bar */}
      <div className="bg-[#F5A623] text-white py-2 px-4">
        <div className="container mx-auto flex items-center justify-between text-sm">
          <span>Abidjan, Cocody</span>
          <div className="hidden md:flex items-center gap-6">
            <span>+225 01 02 03 04 05</span>
            <span>akconstructionservice@gmail.com</span>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <header className="bg-[#785448] text-white">
        <div className="container mx-auto flex items-center justify-between py-4 px-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <img src="/logo_ak.png" width={70} height={70} alt="Logo" />
          </Link>

          {/* Desktop menu */}
          <nav className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="hover:bg-[#F5A623] px-3 py-2 transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Mobile burger */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-white focus:outline-none"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Sidebar mobile */}
        <div
          className={`fixed top-0 right-0 h-full w-64 bg-white shadow-lg transform transition-transform duration-300 ease-in-out ${
            isOpen ? "translate-x-0" : "translate-x-full"
          } md:hidden z-40`}
        >
          <nav className="flex flex-col mt-20 gap-4 px-4">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="hover:bg-[#F5A623] px-3 py-2 rounded transition-colors text-black"
              >
                {link.name}
              </Link>
            ))}
          </nav>
        </div>

        {/* Overlay */}
        {isOpen && (
          <div
            className="fixed inset-0 bg-black/50 z-30 md:hidden"
            onClick={() => setIsOpen(false)}
          />
        )}
      </header>
    </div>
  );
}
