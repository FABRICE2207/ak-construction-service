"use client";

import { MapPin, Phone, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

export default function Contact() {
  return (
    <section id="contact" className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-2">
            Contactez-nous dès aujourd'hui
          </h2>
          <p className="text-gray-600">pour votre projet.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Contact Info */}
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="bg-[#F5A623] p-3 ">
                <MapPin className="h-6 w-6 text-white" />
              </div>
              <div>
                <p className="font-semibold">Abidjan, Cocody</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="bg-[#F5A623] p-3 ">
                <Phone className="h-6 w-6 text-white" />
              </div>
              <div>
                <p className="font-semibold">+ 225 01 02 03 04 05</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="bg-[#F5A623] p-3 ">
                <Mail className="h-6 w-6 text-white" />
              </div>
              <div className="">
                <p className="font-semibold">okconstructionservice@gmail.com</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="space-y-4">
            <div className="grid md:grid-rows-1 lg:grid-cols-2 gap-4">
              <div>
                <input className="border-2 p-2 w-full" placeholder="Nom" />
              </div>
              <div>
                <input className="border-2 p-2 w-full" placeholder="Prénom" />
              </div>
            </div>

            <div className="grid md:grid-rows-1 lg:grid-cols-2 gap-4">
              <div>
                <input
                  className="border-2 p-2 w-full"
                  placeholder="Téléphone"
                />
              </div>
              <div className="border-2 p-2 w-full">
                <select
                  name="typeDevis"
                  id="typeDevis"
                  className="w-full "
                >
                  <option value="">-- Sélectionnez un type --</option>
                  <option value="terrain">Vente de terrain</option>
                  <option value="gestion">Gestion immobilière</option>
                  <option value="conseil">Conseil immobilier</option>
                </select>
              </div>
            </div>

            <input className="border-2 p-4 w-full" placeholder="Sujet" />
            <textarea
              placeholder="Message"
              rows={4}
              className="w-full border-2"
            />
            <button className="w-full p-4 bg-[#F5A623] hover:bg-[#E09612] text-white">
              Envoyer
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
