import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { Services } from "@/components/services"
import { CallToAction } from "@/components/call-to-action"
import { Projects } from "@/components/projects"
import { Footer } from "@/components/footer"
import Header from "@/components/header"
import Contact from "@/components/contact"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <div className="pt-[120px]">
        <Hero />
        <About />
        <Services />
        <CallToAction />
        <Projects />
        <Contact />
        <Footer />
      </div>
    </main>
  )
}
