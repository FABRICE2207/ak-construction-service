export function About() {
  return (
    <section id="apropos" className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="w-full h-48 md:h-64 lg:h-96 overflow-hidden shadow-lg">
            <img
              src="/ak-1.jpg"
              alt="À propos de notre entreprise"
              className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
            />
          </div>

          <div>
            <h2 className="text-3xl font-bold mb-6">À propos de notre entreprise</h2>
            <p className="text-gray-700 mb-4 leading-relaxed">
              Lorem ipsum dolor sit amet consectetur. Nibh ultrices enim massa odio enim. Dignissim et sceleris cursus
              odio aliquam enim. Massa enim lorem sagittis nunc ac duis faucibus mattis dictum. Massa enim sit diam ut
              suspendisse cras pretium ut pulle ntesque enim. Sit magna leo dignissim in. Ac tellus sed lacus sed.
            </p>

            <div className="grid grid-cols-3 gap-4 mt-8 items-center">

              <div className="bg-gray-200 border-2 border-gray-200 text-center py-4">
                <div className="lg:text-xl md:text-sm font-bold">Confiance</div>
              </div>

              <div className="bg-gray-200 border-2 border-gray-200 text-center py-4">
                <div className="lg:text-xl md:text-sm font-bold">Fiabilité</div>
              </div>

              <div className="bg-gray-200 border-2 border-gray-200 text-center py-4">
                <div className="lg:text-xl md:text-sm font-bold">Expertise</div>
              </div>
            </div>

            
          </div>
        </div>
      </div>
    </section>
  )
}
