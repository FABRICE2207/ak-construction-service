import { Building2, Facebook, Youtube, Instagram } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

export function Footer() {
  return (
    <footer className="bg-[#1A1A1A] text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-12">
          {/* Logo and Description */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <img src="/logo_ak.png"  width={90} height={90} alt="Logo" />
              
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Lorem ipsum dolor sit amet consectetur. Lectus enim massa odio enim lacinia. Condimentum non mauris
              ultrices diam fringilla imperdiet mattis. Diam odio laoreet id velit moncus.
            </p>
          </div>

          {/* Liens utiles */}
          <div>
            <h3 className="font-bold mb-4">Liens utiles</h3>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li>
                <Link href="#accueil" className="hover:text-[#F5A623] transition-colors">
                  Accueil
                </Link>
              </li>
              <li>
                <Link href="/apropos" className="hover:text-[#F5A623] transition-colors">
                  A propos de nous
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-[#F5A623] transition-colors">
                  Nos services
                </Link>
              </li>
              <li>
                <Link href="/projet" className="hover:text-[#F5A623] transition-colors">
                  Nos projets
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#F5A623] transition-colors">
                  Contacter-nous
                </Link>
              </li>
            </ul>
          </div>

          {/* Nos réseaux */}
          <div>
            <h3 className="font-bold mb-4">Nos réseaux</h3>
            <div className="flex gap-4">
              <Link
                href="#"
                className="bg-white text-black p-2 rounded-full hover:bg-[#F5A623] hover:text-white transition-colors"
              >
                <Facebook className="h-5 w-5" />
              </Link>
              <Link
                href="#"
                className="bg-white text-black p-2 rounded-full hover:bg-[#F5A623] hover:text-white transition-colors"
              >
                <Youtube className="h-5 w-5" />
              </Link>
              <Link
                href="#"
                className="bg-white text-black p-2 rounded-full hover:bg-[#F5A623] hover:text-white transition-colors"
              >
                <Instagram className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
