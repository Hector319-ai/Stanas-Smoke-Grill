"use client"

export function About() {
  return (
    <section id="nosotros" className="py-20 sm:py-28 bg-secondary">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 sm:gap-16 items-center">
          {/* Text Content */}
          <div className="order-2 lg:order-1">
            <span className="text-gold text-xs sm:text-sm font-medium tracking-[0.2em] uppercase">
              Nuestra Historia
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mt-3 sm:mt-4 mb-6 sm:mb-8 text-balance">
              Sobre Nosotros
            </h2>
            <div className="space-y-4 sm:space-y-6">
              <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
                En Satanas Smoke & Grill llevamos la parrilla a otro nivel. Cada corte es seleccionado cuidadosamente y preparado al fuego para resaltar su sabor natural.
              </p>
              <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
                Nuestro espacio está diseñado para que disfrutes desde una cena tranquila hasta una reunión con amigos, siempre con el equilibrio perfecto entre ambiente, música y gastronomía.
              </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 sm:gap-8 mt-8 sm:mt-10 pt-8 sm:pt-10 border-t border-border">
              <div>
                <span className="block font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-primary">100%</span>
                <span className="text-xs sm:text-sm text-muted-foreground">Fuego Vivo</span>
              </div>
              <div>
                <span className="block font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-primary">5★</span>
                <span className="text-xs sm:text-sm text-muted-foreground">Calificación</span>
              </div>
              <div>
                <span className="block font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-primary">+500</span>
                <span className="text-xs sm:text-sm text-muted-foreground">Clientes Felices</span>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="order-1 lg:order-2 relative">
            <div className="relative aspect-[4/3] rounded-lg overflow-hidden">
              <img
                src="/images/restaurant-interior.jpg"
                alt="Interior del restaurante Satanas Smoke & Grill"
                className="w-full h-full object-cover"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent" />
            </div>
            {/* Decorative Element */}
            <div className="absolute -bottom-4 -right-4 w-24 sm:w-32 h-24 sm:h-32 border-2 border-primary rounded-lg -z-10" />
          </div>
        </div>
      </div>
    </section>
  )
}
