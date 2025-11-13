import Header from "../../components/header";
import {Footer} from "../../components/footer";
import { About } from "@/components/about";

export default function Apropos() {
  return (
    <main className="min-h-screen">
      <Header />
      
      <div className="pt-[120px]">
      <section className="relative h-40 flex items-center justify-center text-white">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/construction.jpg')" }}
      >
        <div className="absolute inset-0 bg-black/50" />
      </div>

      <div className="relative z-10 container mx-auto px-4 text-center text-white">
        <h1 className="text-5xl font-bold mb-6 text-balance">A propos de nous</h1>
      </div>
    </section>

      <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-gray-700 mb-4 leading-relaxed">
              Lorem ipsum dolor sit amet consectetur. Nibh 
ultrices enim egestas odio dolor. Dignissim et 
sagittis cursus duis aliquam nulla. Massa enim 
lorem sagittis nunc eu duis faucibus mattis 
dictum. Lorem elit est diam aliquam pulvinar. 
Ac vel sit suspendisse cursus pretium eu pelle
ntesque interdum. Sit magna leo dignissim in. 
Ac tellus sed lacus sed. Lorem elit est diam aliquam pulvinar. 
Ac vel sit suspendisse cursus pretium eu pelle
ntesque interdum. Sit magna leo dignissim in. 
Ac tellus sed lacus sed.Lorem elit est diam aliquam pulvinar. 
Ac vel sit suspendisse cursus pretium eu pelle
ntesque interdum. 
            </p>
          </div>

          <div className="w-full h-48 md:h-64 lg:h-80 overflow-hidden shadow-lg">
            <img
              src="/ak-2.jpg"
              alt="À propos de notre entreprise"
              className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
            />
          </div>
        </div>
      </div>
    </section>
        
      </div>
      <Footer />
    </main>
  )
}
