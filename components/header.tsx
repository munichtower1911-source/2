"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Menu, Phone } from "lucide-react"
import { cn } from "@/lib/utils"

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/pricing", label: "Pricing" },
  { href: "/service-area", label: "Service Area" },
  { href: "/contact", label: "Contact" },
]

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
      isScrolled 
        ? "bg-background/95 backdrop-blur-md shadow-sm" 
        : "bg-transparent"
    )}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Left: Call Now (hidden on mobile) */}
          <div className="hidden md:block w-48">
            <Button variant="ghost" size="sm" asChild className="text-muted-foreground hover:text-foreground">
              <a href="tel:7542936778">
                <Phone className="w-4 h-4 mr-2" />
                (754) 293-6778
              </a>
            </Button>
          </div>

          {/* Center: Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <Image
              src="/logo.jpg"
              alt="Local Girl Cleaning LLC Logo"
              width={48}
              height={48}
              className="rounded-lg"
            />
            <div className="text-center">
              <p className="font-serif text-lg font-semibold text-foreground leading-tight">Local Girl</p>
              <p className="text-xs text-muted-foreground tracking-wide">CLEANING</p>
            </div>
          </Link>

          {/* Right: CTA + Mobile Menu */}
          <div className="flex items-center gap-2 w-48 justify-end">
            <Button asChild className="hidden md:inline-flex bg-primary hover:bg-primary/90">
              <Link href="/pricing">
                Build My Plan
              </Link>
            </Button>

            {/* Mobile menu */}
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden">
                  <Menu className="w-5 h-5" />
                  <span className="sr-only">Open menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-80">
                <div className="flex flex-col h-full">
                  <div className="flex items-center gap-3 mb-8">
                    <Image
                      src="/logo.jpg"
                      alt="Local Girl Cleaning LLC Logo"
                      width={48}
                      height={48}
                      className="rounded-lg"
                    />
                    <div>
                      <p className="font-serif text-lg font-semibold text-foreground leading-tight">Local Girl</p>
                      <p className="text-xs text-muted-foreground tracking-wide">CLEANING</p>
                    </div>
                  </div>

                  <nav className="flex flex-col gap-1">
                    {navLinks.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => setIsOpen(false)}
                        className={cn(
                          "px-4 py-3 rounded-lg text-lg transition-colors",
                          pathname === link.href
                            ? "bg-primary/10 text-primary font-medium"
                            : "text-muted-foreground hover:bg-muted hover:text-foreground"
                        )}
                      >
                        {link.label}
                      </Link>
                    ))}
                  </nav>

                  <div className="mt-auto space-y-3 pt-8 border-t border-border">
                    <Button asChild className="w-full bg-primary hover:bg-primary/90">
                      <Link href="/pricing" onClick={() => setIsOpen(false)}>
                        Build My Cleaning Plan
                      </Link>
                    </Button>
                    <Button asChild variant="outline" className="w-full bg-transparent">
                      <a href="tel:7542936778">
                        <Phone className="w-4 h-4 mr-2" />
                        (754) 293-6778
                      </a>
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center justify-center gap-1 pb-4">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "px-4 py-2 rounded-full text-sm font-medium transition-colors",
                pathname === link.href
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  )
}
