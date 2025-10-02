import { Award, Heart, Star } from "lucide-react"
import { CameraComponent } from "./Camera" // Renamed import for Camera component

const stats = [
  { icon: CameraComponent, value: "500+", label: "Eventos Fotografados" },
  { icon: Heart, value: "98%", label: "Clientes Satisfeitos" },
  { icon: Award, value: "15+", label: "Anos de Experiência" },
  { icon: Star, value: "5.0", label: "Avaliação Média" },
]

export function About() {
  return (
    <section id="about" className="py-20 sm:py-32 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image */}
          <div className="relative">
            <div className="aspect-[4/5] rounded-lg overflow-hidden">
              <img
                src="/images/maycon-martins.jpeg"
                alt="Màycon Martins - Fotógrafo Profissional"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-accent/10 rounded-lg -z-10" />
          </div>

          {/* Content */}
          <div className="space-y-6">
            <div>
              <p className="text-accent font-medium mb-2">Sobre Mim</p>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-6 text-balance">
                Paixão por Capturar Momentos Únicos
              </h2>
            </div>

            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Sou Màycon Martins e há mais de 15 anos dedico-me à arte da fotografia de eventos, transformando
                momentos efêmeros em memórias eternas. Baseado em Viçosa, Minas Gerais, cada evento é único, e meu
                objetivo é capturar a essência e emoção de cada celebração.
              </p>
              <p>
                Minha abordagem combina técnica profissional com sensibilidade artística, garantindo que cada fotografia
                conte uma história autêntica. Trabalho discretamente para capturar momentos naturais e espontâneos que
                você vai querer reviver para sempre.
              </p>
              <p>
                Especializado em casamentos, eventos corporativos e celebrações especiais, ofereço um serviço
                personalizado que se adapta às suas necessidades e expectativas.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-6 pt-6">
              {stats.map((stat, index) => (
                <div key={index} className="space-y-2">
                  <div className="inline-flex p-2 rounded-lg bg-accent/10 text-accent">
                    <stat.icon size={20} />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
