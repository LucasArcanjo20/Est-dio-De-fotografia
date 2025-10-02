import { Card, CardContent } from "@/components/ui/card"
import { Camera, Users, Sparkles, Heart, Briefcase, PartyPopper } from "lucide-react"

const services = [
  {
    icon: Heart,
    title: "Casamentos",
    description: "Cobertura completa do seu dia especial, desde os preparativos até a festa.",
  },
  {
    icon: Briefcase,
    title: "Eventos Corporativos",
    description: "Fotografia profissional para conferências, seminários e eventos empresariais.",
  },
  {
    icon: PartyPopper,
    title: "Festas & Celebrações",
    description: "Aniversários, formaturas e celebrações especiais capturadas com emoção.",
  },
  {
    icon: Users,
    title: "Ensaios em Grupo",
    description: "Sessões fotográficas para famílias, amigos e grupos especiais.",
  },
  {
    icon: Sparkles,
    title: "Edição Profissional",
    description: "Tratamento e edição de alta qualidade para todas as fotografias.",
  },
  {
    icon: Camera,
    title: "Álbuns Personalizados",
    description: "Criação de álbuns físicos e digitais com design exclusivo.",
  },
]

export function Services() {
  return (
    <section id="services" className="py-20 sm:py-32 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-4 text-balance">
            Serviços Especializados
          </h2>
          <p className="text-lg text-muted-foreground text-pretty leading-relaxed">
            Oferecemos uma gama completa de serviços fotográficos para tornar seu evento memorável
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <Card
              key={index}
              className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border-border/50"
            >
              <CardContent className="p-6 sm:p-8">
                <div className="mb-4 inline-flex p-3 rounded-lg bg-accent/10 text-accent group-hover:bg-accent group-hover:text-accent-foreground transition-colors">
                  <service.icon size={24} />
                </div>
                <h3 className="text-xl font-semibold mb-2 text-foreground">{service.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
