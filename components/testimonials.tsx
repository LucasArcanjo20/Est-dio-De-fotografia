import { Card, CardContent } from "@/components/ui/card"
import { Star } from "lucide-react"

const testimonials = [
  {
    name: "Ana Silva",
    role: "Noiva",
    image: "/woman-portrait-happy-bride.jpg",
    content:
      "Simplesmente perfeito! As fotos do nosso casamento superaram todas as expectativas. Cada momento foi capturado com sensibilidade e profissionalismo.",
    rating: 5,
  },
  {
    name: "Carlos Mendes",
    role: "Diretor de Marketing",
    image: "/man-portrait-professional-business.jpg",
    content:
      "Contratamos para nosso evento corporativo e o resultado foi excepcional. Fotos de alta qualidade que transmitiram perfeitamente a atmosfera do evento.",
    rating: 5,
  },
  {
    name: "Mariana Costa",
    role: "Aniversariante",
    image: "/woman-portrait-smiling-happy.jpg",
    content:
      "Minha festa de 50 anos ficou eternizada em fotografias lindas! O fotógrafo foi discreto e conseguiu capturar todos os momentos especiais.",
    rating: 5,
  },
]

export function Testimonials() {
  return (
    <section className="py-20 sm:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-4 text-balance">
            O Que Dizem Nossos Clientes
          </h2>
          <p className="text-lg text-muted-foreground text-pretty leading-relaxed">
            A satisfação dos clientes é nossa maior recompensa
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="border-border/50">
              <CardContent className="p-6 sm:p-8 space-y-4">
                {/* Rating */}
                <div className="flex gap-1">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} size={16} className="fill-accent text-accent" />
                  ))}
                </div>

                {/* Content */}
                <p className="text-muted-foreground leading-relaxed">{testimonial.content}</p>

                {/* Author */}
                <div className="flex items-center gap-3 pt-4 border-t border-border">
                  <img
                    src={testimonial.image || "/placeholder.svg"}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-semibold text-foreground">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
