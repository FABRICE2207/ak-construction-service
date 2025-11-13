export default function ProjectGrid() {
  const services = [
    {
      title: "Construction de villa duplex 5 pièces",
      image: "/maisons-de-campagne-modernes-en-construction.jpg",
    },
    {
      title: "Construction de villa duplex 5 pièces",
      image: "/maisons-de-campagne-modernes-en-construction.jpg",
    },
    {
      title: "Construction de villa duplex 5 pièces",
      image: "/maisons-de-campagne-modernes-en-construction.jpg",
    },
    {
      title: "Construction de villa duplex 5 pièces",
      image: "/maisons-de-campagne-modernes-en-construction.jpg",
    },
    {
      title: "Construction de villa duplex 5 pièces",
      image: "/maisons-de-campagne-modernes-en-construction.jpg",
    },
    {
      title: "Construction de villa duplex 5 pièces",
      image: "/maisons-de-campagne-modernes-en-construction.jpg",
    },
    {
      title: "Construction de villa duplex 5 pièces",
      image: "/maisons-de-campagne-modernes-en-construction.jpg",
    },
    {
      title: "Construction de villa duplex 5 pièces",
      image: "/maisons-de-campagne-modernes-en-construction.jpg",
    },
    {
      title: "Construction de villa duplex 5 pièces",
      image: "/maisons-de-campagne-modernes-en-construction.jpg",
    },
    
  ];

  return (
    <section className="py-10 bg-gray-50">
      <div className="container mx-auto px-4">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-[#F5A623] shadow hover:shadow-lg transition duration-75 overflow-hidden"
            >
              <img
                src={service.image}
                alt={service.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-4 text-center">
                <h3 className="text-lg font-semibold text-white">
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
