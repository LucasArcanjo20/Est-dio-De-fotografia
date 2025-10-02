"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"

const categories = ["Todos", "Casamentos", "Corporativo", "Festas"]

const portfolioItems = [
  {
    category: "Casamentos",
    image: "/elegant-wedding-ceremony-bride-groom.jpg",
    title: "Casamento",
  },
  {
    category: "Corporativo",
    image: "/corporate-event-conference-professional.jpg",
    title: "Conferência",
  },
  {
    category: "Festas",
    image: "/birthday-party-celebration-colorful.jpg",
    title: "Aniversário de 50 Anos",
  },
  {
    category: "Casamentos",
    image: "/wedding-reception-dance-celebration.jpg",
    title: "Casamento",
  },
  {
    category: "Corporativo",
    image: "/business-seminar-presentation-audience.jpg",
    title: "Seminário Empresarial",
  },
  {
    category: "Festas",
    image: "/graduation-party-celebration-happy.jpg",
    title: "Formatura",
  },
]

export function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("Todos")

  const filteredItems =
    activeCategory === "Todos" ? portfolioItems : portfolioItems.filter((item) => item.category === activeCategory)

  return (
    <section id="portfolio" className="py-20 sm:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-4 text-balance">
            Portfolio de Trabalhos
          </h2>
          <p className="text-lg text-muted-foreground text-pretty leading-relaxed">
            Explore alguns dos momentos especiais que tive o privilégio de capturar
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
          {categories.map((category) => (
            <Button
              key={category}
              variant={activeCategory === category ? "default" : "outline"}
              onClick={() => setActiveCategory(category)}
              size="sm"
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {filteredItems.map((item, index) => (
            <div key={index} className="group relative aspect-[4/3] overflow-hidden rounded-lg bg-muted cursor-pointer">
              <img
                src={item.image || "/placeholder.svg"}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <p className="text-xs font-medium text-accent mb-1">{item.category}</p>
                  <h3 className="text-lg font-semibold text-foreground">{item.title}</h3>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
