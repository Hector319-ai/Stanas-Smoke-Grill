"use client"

import { Phone, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"

export function CTA() {
  return (
    <section className="relative py-20 sm:py-28 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-fire" />
      
      {/* Pattern Overlay */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)`,
          backgroundSize: '32px 32px',
        }} />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
        <span className="inline-block text-primary-foreground/80 text-xs sm:text-sm font-medium tracking-[0.2em] uppercase mb-4 sm:mb-6">
          ¿Listo para una experiencia única?
        </span>
        <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground mb-4 sm:mb-6 text-balance">
          Reserva Tu Mesa Ahora
        </h2>
        <p className="text-base sm:text-lg md:text-xl text-primary-foreground/80 max-w-2xl mx-auto mb-8 sm:mb-10 text-pretty">
          No esperes más para disfrutar de la mejor parrilla en Ciudad Guzmán. Llámanos y asegura tu lugar.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button
            asChild
            size="lg"
            className="w-full sm:w-auto bg-primary-foreground text-primary hover:bg-primary-foreground/90 text-base sm:text-lg px-6 sm:px-8 py-5 sm:py-6 rounded-none"
          >
            <a href="tel:+523411022735" className="flex items-center justify-center gap-3">
              <Phone className="h-5 w-5" />
              <span>Llamar ahora</span>
            </a>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="w-full sm:w-auto border-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10 text-base sm:text-lg px-6 sm:px-8 py-5 sm:py-6 rounded-none bg-transparent"
          >
            <a
              href="https://maps.google.com/?q=C.+José+María+Morelos+y+Pavón+333,+Cd+Guzmán+Centro,+Jalisco"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3"
            >
              <MapPin className="h-5 w-5" />
              <span>Cómo llegar</span>
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}
