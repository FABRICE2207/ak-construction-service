export function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center text-white">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/construction.jpg')" }}
      >
        <div className="absolute inset-0 bg-black/50" />
      </div>

      <div className="relative z-10 container mx-auto px-4 text-center text-white">
        <h1 className="text-5xl font-bold mb-6 text-balance">CONSTRUIRE L'AVENIR, ENSEMBLE</h1>
        <p className="text-xl max-w-3xl mx-auto text-pretty">
          AK CONSTRUCTION SERVICE met son expertise au service de vos projets BTP, vente de terrain et infrastructures durables.
        </p>
      </div>
    </section>
  )
}
