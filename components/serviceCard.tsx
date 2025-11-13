export default function ServicesGrid() {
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
    {
      title: "Construction",
      image: "/construction_batiment.jpg",
    },
    {
      title: "Aménagement foncier",
      image: "/foncier_amenagement.jpg",
    },
  ];

  return (
    <section className="py-10 bg-gray-50">
      <div className="container mx-auto px-4">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white shadow hover:shadow-lg transition duration-75 overflow-hidden"
            >
              <img
                src={service.image}
                alt={service.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-4 text-center">
                <h3 className="text-lg font-semibold text-gray-800">
                  {service.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
