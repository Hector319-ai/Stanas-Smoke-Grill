"use client"

import { MapPin, Phone, Clock, Instagram, Facebook } from "lucide-react"

const schedule = [
  { day: "Lunes", hours: "Cerrado" },
  { day: "Martes", hours: "Cerrado" },
  { day: "Miércoles", hours: "Cerrado" },
  { day: "Jueves", hours: "6:00 pm – 12:00 am" },
  { day: "Viernes", hours: "6:00 pm – 12:00 am" },
  { day: "Sábado", hours: "2:00 pm – 12:00 am" },
  { day: "Domingo", hours: "2:00 pm – 12:00 am" },
]

export function Footer() {
  return (
    <footer id="contacto" className="bg-card border-t border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="mb-4 sm:mb-6">
              <span className="font-serif text-2xl sm:text-3xl font-bold text-foreground">SATANAS</span>
              <span className="block text-gold text-xs sm:text-sm font-medium tracking-[0.15em]">
                SMOKE & GRILL
              </span>
            </div>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed mb-4 sm:mb-6">
              El arte del fuego lento, llevado a su máxima expresión.
            </p>
            {/* Social Links */}
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-serif text-lg sm:text-xl font-bold text-foreground mb-4 sm:mb-6">Contacto</h3>
            <ul className="space-y-3 sm:space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                <span className="text-sm sm:text-base text-muted-foreground">
                  C. José María Morelos y Pavón 333, Cd Guzmán Centro, Jalisco
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-primary shrink-0" />
                <a
                  href="tel:+523411022735"
                  className="text-sm sm:text-base text-muted-foreground hover:text-foreground transition-colors"
                >
                  +52 341 102 2735
                </a>
              </li>
            </ul>
          </div>

          {/* Schedule */}
          <div className="lg:col-span-2">
            <h3 className="font-serif text-lg sm:text-xl font-bold text-foreground mb-4 sm:mb-6 flex items-center gap-2">
              <Clock className="h-5 w-5 text-primary" />
              Horarios
            </h3>
            <div className="grid grid-cols-2 gap-2 sm:gap-3">
              {schedule.map(({ day, hours }) => (
                <div key={day} className="flex justify-between py-2 border-b border-border">
                  <span className="text-sm sm:text-base text-muted-foreground">{day}</span>
                  <span className={`text-sm sm:text-base font-medium ${hours === "Cerrado" ? "text-primary" : "text-foreground"}`}>
                    {hours}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-10 sm:mt-12 pt-6 sm:pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs sm:text-sm text-muted-foreground text-center sm:text-left">
            © {new Date().getFullYear()} Satanas Smoke & Grill. Todos los derechos reservados.
          </p>
          <p className="text-xs sm:text-sm text-muted-foreground">
            Ciudad Guzmán, Jalisco, México
          </p>
        </div>
      </div>
    </footer>
  )
}
