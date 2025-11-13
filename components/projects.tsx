"use client"

import { useEffect, useRef } from "react"

export function Projects() {
  const projects = [
    {
      image: "/businessman-holding-house-model-in-hands.jpg",
    },
    {
      image: "/businessman-holding-house-model-in-hands.jpg",
    },
    {
      image: "/businessman-holding-house-model-in-hands.jpg",
    },
    {
      image: "/businessman-holding-house-model-in-hands.jpg",
    },
    {
      image: "/businessman-holding-house-model-in-hands.jpg",
    },
    {
      image: "/businessman-holding-house-model-in-hands.jpg",
    },
    {
      image: "/businessman-holding-house-model-in-hands.jpg",
    },
    {
      image: "/businessman-holding-house-model-in-hands.jpg",
    },
  ]

  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const scrollContainer = scrollRef.current
    if (!scrollContainer) return

    let scrollAmount = 0
    const scrollSpeed = 1 // pixels per frame

    const scroll = () => {
      scrollAmount += scrollSpeed
      scrollContainer.scrollLeft = scrollAmount

      if (scrollAmount >= scrollContainer.scrollWidth / 2) {
        scrollAmount = 0
        scrollContainer.scrollLeft = 0
      }
    }

    const intervalId = setInterval(scroll, 20)

    return () => clearInterval(intervalId)
  }, [])

  return (
    <section id="projets" className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12">Découvrez nos projets</h2>

        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-hidden scroll-smooth"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {projects.map((project, index) => (
            <div key={index} className="flex-shrink-0 w-72 overflow-hidden shadow-lg">
              <img
                src={project.image || "/placeholder.svg"}
                alt={`Projet ${index + 1}`}
                className="w-full h-56 object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
