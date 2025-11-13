export function HeroPage() {
  return (
    <section className="relative h-40 flex items-center justify-center text-white">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/construction.jpg')" }}
      >
        <div className="absolute inset-0 bg-black/50" />
      </div>

      <div className="relative z-10 container mx-auto px-4 text-center text-white">
        <h1 className="text-5xl font-bold mb-6 text-balance">A PROPOS DE NOUS</h1>
      </div>
    </section>
  )
}
