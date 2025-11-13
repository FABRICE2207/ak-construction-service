import Link from "next/link"


export function Services() {
  const services = [
    {
      title: "Vente et Achat de terrain",
      image: "/terrain.jpg",
    },
    {
      title: "Gestion immobilière",
      image: "/gestion_immobiliere.jpg",
    },
    {
      title: "Suivie et contrôle",
      image: "/suivie_controle.jpg",
    },
    {
      title: "Conseil immobilier",
      image: "/conseil_immobilier.jpg",
    },
  ]

  return (
    <section id="services" className="py-16 bg-[#785448]">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-white mb-12">Nos services</h2>

        <div className="grid md:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <div key={index} className="overflow-hidden">
              <img src={service.image || "/placeholder.svg"} alt={service.title} className="w-full h-48 object-cover" />
              <div className="p-4 bg-white">
                <h3 className="font-semibold text-center">{service.title}</h3>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center items-center mt-4">
          <Link href="/services" className="bg-white items-center px-5 py-2 hover:text-white hover:bg-[#F5A623]">Voir plus</Link>
        </div>
      </div>
    </section>
  )
}
