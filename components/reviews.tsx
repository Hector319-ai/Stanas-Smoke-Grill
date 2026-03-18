"use client"

import { Star, Quote } from "lucide-react"

const reviews = [
  {
    name: "María González",
    text: "Excelente experiencia familiar, destacan el rib eye y el aguachile negro. Ambiente cálido, música perfecta y transmisión de fútbol.",
  },
  {
    name: "Roberto Hernández",
    text: "Un menú ideal para los amantes de la carne, con muy buena calidad en cada platillo.",
  },
  {
    name: "Ana Martínez",
    text: "Ambiente tranquilo, perfecto para conversar y disfrutar en grupos de cualquier tamaño.",
  },
]

export function Reviews() {
  return (
    <section id="resenas" className="py-20 sm:py-28 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-16">
          <span className="text-gold text-xs sm:text-sm font-medium tracking-[0.2em] uppercase">
            Testimonios
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mt-3 sm:mt-4 text-balance">
            Lo Que Dicen Nuestros Clientes
          </h2>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {reviews.map((review, index) => (
            <div
              key={review.name}
              className="relative p-6 sm:p-8 bg-card border border-border rounded-lg"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Quote Icon */}
              <Quote className="h-8 w-8 sm:h-10 sm:w-10 text-primary/20 mb-4 sm:mb-6" />

              {/* Stars */}
              <div className="flex gap-1 mb-4 sm:mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 sm:h-5 sm:w-5 fill-accent text-accent" />
                ))}
              </div>

              {/* Review Text */}
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-5 sm:mb-6">
                {'"'}{review.text}{'"'}
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-primary/20 flex items-center justify-center">
                  <span className="font-serif text-lg sm:text-xl font-bold text-primary">
                    {review.name.charAt(0)}
                  </span>
                </div>
                <span className="font-medium text-foreground text-sm sm:text-base">{review.name}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
