"use client"

import { useEffect, useState } from "react"
import { Phone, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Hero() {
  const [offsetY, setOffsetY] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      setOffsetY(window.scrollY)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Parallax Background */}
      <div
        className="absolute inset-0 z-0"
        style={{ transform: `translateY(${offsetY * 0.5}px)` }}
      >
        <img
          src="/images/hero-grill.jpg"
          alt="Carne premium a la parrilla con fuego"
          className="w-full h-[120%] object-cover"
        />
      </div>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background z-10" />

      {/* Content */}
      <div className="relative z-20 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
        <div className="animate-fade-in">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 mb-6 sm:mb-8">
            <span className="h-px w-8 sm:w-12 bg-accent" />
            <span className="text-gold text-xs sm:text-sm font-medium tracking-[0.2em] uppercase">
              Parrilla Premium
            </span>
            <span className="h-px w-8 sm:w-12 bg-accent" />
          </div>

          {/* Main Title */}
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight text-foreground mb-4 sm:mb-6 text-balance text-shadow-fire">
            El arte del fuego lento, llevado a su máxima expresión
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8 sm:mb-10 text-pretty">
            Cortes premium, mariscos intensos y un ambiente perfecto para disfrutar sin prisas
          </p>

          {/* CTA Button */}
          <Button
            asChild
            size="lg"
            className="bg-fire text-primary-foreground hover:opacity-90 transition-opacity text-base sm:text-lg px-6 sm:px-8 py-5 sm:py-6 rounded-none"
          >
            <a href="tel:+523411022735" className="flex items-center gap-3">
              <Phone className="h-5 w-5" />
              <span>Reservar ahora</span>
            </a>
          </Button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 animate-bounce">
        <a href="#especialidades" aria-label="Scroll down">
          <ChevronDown className="h-8 w-8 text-muted-foreground" />
        </a>
      </div>

      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in {
          animation: fade-in 1s ease-out;
        }
      `}</style>
    </section>
  )
}
