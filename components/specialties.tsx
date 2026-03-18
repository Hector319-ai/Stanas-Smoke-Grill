"use client"

import { Flame, Fish, Wine } from "lucide-react"

const specialties = [
  {
    icon: Flame,
    title: "Cortes Premium a la Parrilla",
    description:
      "Selección de los mejores cortes, preparados al fuego vivo para lograr ese sabor ahumado único y una textura perfecta en cada bocado.",
  },
  {
    icon: Fish,
    title: "Aguachile de Camarón Ahumado",
    description:
      "Nuestra especialidad del mar: camarones frescos con un toque ahumado único y un sabor picante que despierta todos los sentidos.",
  },
  {
    icon: Wine,
    title: "Ambiente y Experiencia",
    description:
      "Un espacio diseñado para disfrutar: música perfecta, transmisiones deportivas y el equilibrio ideal entre elegancia y comodidad.",
  },
]

export function Specialties() {
  return (
    <section id="especialidades" className="py-20 sm:py-28 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-16">
          <span className="text-gold text-xs sm:text-sm font-medium tracking-[0.2em] uppercase">
            Lo que nos hace únicos
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mt-3 sm:mt-4 text-balance">
            Nuestras Especialidades
          </h2>
        </div>

        {/* Specialties Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {specialties.map((specialty, index) => (
            <div
              key={specialty.title}
              className="group relative p-6 sm:p-8 bg-card border border-border rounded-lg hover:border-primary/50 transition-all duration-300"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Icon */}
              <div className="inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-primary/10 mb-5 sm:mb-6 group-hover:bg-primary/20 transition-colors">
                <specialty.icon className="h-6 w-6 sm:h-7 sm:w-7 text-primary" />
              </div>

              {/* Content */}
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-foreground mb-3 sm:mb-4">
                {specialty.title}
              </h3>
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                {specialty.description}
              </p>

              {/* Decorative Line */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-primary/0 via-primary to-primary/0 opacity-0 group-hover:opacity-100 transition-opacity rounded-b-lg" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
