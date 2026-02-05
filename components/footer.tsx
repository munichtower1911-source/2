import Link from "next/link"
import Image from "next/image"
import { Phone, Mail, MapPin } from "lucide-react"

const quickLinks = [
  { href: "/services", label: "Our Services" },
  { href: "/pricing", label: "Pricing & Estimator" },
  { href: "/service-area", label: "Service Area" },
  { href: "/contact", label: "Book Now" },
]

const services = [
  { href: "/services#deep-clean", label: "Deep Cleaning" },
  { href: "/services#recurring", label: "Recurring Service" },
  { href: "/services#move", label: "Move In/Out" },
  { href: "/services#airbnb", label: "Airbnb Turnover" },
]

export function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Image
                src="/logo.jpg"
                alt="Local Girl Cleaning LLC Logo"
                width={48}
                height={48}
                className="rounded-lg"
              />
              <div>
                <p className="font-serif text-lg font-semibold leading-tight">Local Girl</p>
                <p className="text-xs text-background/60 tracking-wide">CLEANING</p>
              </div>
            </div>
            <p className="text-sm text-background/70 leading-relaxed">
              Professional cleaning services in North Port, FL. We treat your home with the care and attention it deserves.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link 
                    href={link.href}
                    className="text-sm text-background/70 hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold mb-4">Services</h4>
            <ul className="space-y-2">
              {services.map((link) => (
                <li key={link.href}>
                  <Link 
                    href={link.href}
                    className="text-sm text-background/70 hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li>
                <a 
                  href="tel:7542936778"
                  className="flex items-center gap-3 text-sm text-background/70 hover:text-primary transition-colors"
                >
                  <Phone className="w-4 h-4 flex-shrink-0" />
                  (754) 293-6778
                </a>
              </li>
              <li>
                <a 
                  href="mailto:info@localgirlcleaning.com"
                  className="flex items-center gap-3 text-sm text-background/70 hover:text-primary transition-colors"
                >
                  <Mail className="w-4 h-4 flex-shrink-0" />
                  info@localgirlcleaning.com
                </a>
              </li>
              <li className="flex items-center gap-3 text-sm text-background/70">
                <MapPin className="w-4 h-4 flex-shrink-0" />
                2556 Sparkle Ln, North Port, FL 34286
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-background/10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-background/50">
            <p>&copy; {new Date().getFullYear()} Local Girl Cleaning LLC. All rights reserved.</p>
            <div className="flex gap-6">
              <Link href="/privacy-policy" className="hover:text-background/70 transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms-of-service" className="hover:text-background/70 transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
