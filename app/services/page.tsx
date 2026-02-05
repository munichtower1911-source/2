"use client"

import React from "react"

import { useState } from "react"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { MobileCallButton } from "@/components/mobile-call-button"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { 
  Sparkles, 
  RefreshCw, 
  Truck, 
  Building2, 
  Home,
  Building,
  Check,
  Clock,
  ArrowRight
} from "lucide-react"
import { cn } from "@/lib/utils"

interface Service {
  id: string
  title: string
  description: string
  longDescription: string
  icon: React.ElementType
  included: { category: string; items: string[] }[]
  duration: string
  recommendedAddons: string[]
  idealFor: string[]
}

const services: Service[] = [
  {
    id: "deep-clean",
    title: "Deep Clean",
    description: "A thorough top-to-bottom cleaning that reaches every corner of your home.",
    longDescription: "Our deep cleaning service goes beyond the surface to tackle built-up grime, dust, and dirt in areas that don't get attention during regular cleaning. Perfect for a seasonal refresh or preparing your home for special occasions.",
    icon: Sparkles,
    included: [
      {
        category: "Kitchen",
        items: ["Clean and sanitize countertops", "Degrease stovetop and hood", "Clean exterior of appliances", "Wipe cabinet fronts", "Clean sink and fixtures"],
      },
      {
        category: "Bathrooms",
        items: ["Deep scrub tub/shower", "Clean and sanitize toilet", "Polish mirrors and fixtures", "Scrub tile and grout", "Clean cabinet exteriors"],
      },
      {
        category: "Living Areas",
        items: ["Dust all surfaces and decor", "Vacuum upholstery", "Clean baseboards", "Dust ceiling fans and vents", "Vacuum and mop all floors"],
      },
      {
        category: "Bedrooms",
        items: ["Dust all furniture", "Change linens (if provided)", "Vacuum under beds", "Clean mirrors", "Organize surfaces"],
      },
    ],
    duration: "4-6 hours",
    recommendedAddons: ["Inside fridge", "Inside oven", "Interior windows", "Inside cabinets"],
    idealFor: ["Seasonal refresh", "Pre-event preparation", "New homeowners", "Post-illness sanitization"],
  },
  {
    id: "recurring",
    title: "Recurring Clean",
    description: "Regular maintenance cleaning to keep your home consistently fresh.",
    longDescription: "Our recurring cleaning service maintains your home's cleanliness on a schedule that works for you. Enjoy coming home to a fresh, tidy space without lifting a finger.",
    icon: RefreshCw,
    included: [
      {
        category: "Kitchen",
        items: ["Wipe counters and backsplash", "Clean stovetop", "Wipe appliance exteriors", "Clean sink and fixtures", "Take out trash"],
      },
      {
        category: "Bathrooms",
        items: ["Clean and sanitize toilet", "Clean tub/shower", "Wipe counters and sinks", "Polish mirrors", "Mop floors"],
      },
      {
        category: "Living Areas",
        items: ["Dust surfaces", "Vacuum carpets and rugs", "Mop hard floors", "Tidy and organize", "Empty trash cans"],
      },
      {
        category: "Bedrooms",
        items: ["Make beds", "Dust surfaces", "Vacuum floors", "Empty trash", "Light organization"],
      },
    ],
    duration: "2-4 hours",
    recommendedAddons: ["Laundry service", "Inside fridge", "Pet hair treatment"],
    idealFor: ["Busy professionals", "Families with children", "Pet owners", "Anyone who values consistency"],
  },
  {
    id: "move",
    title: "Move In/Out",
    description: "Make your old place sparkle or your new home feel fresh.",
    longDescription: "Whether you're moving in or moving out, our comprehensive cleaning ensures every inch is spotless. Get your deposit back or start fresh in your new home with complete peace of mind.",
    icon: Truck,
    included: [
      {
        category: "Kitchen",
        items: ["Inside all cabinets and drawers", "Inside refrigerator", "Inside oven", "Clean all appliances", "Degrease hood and fans"],
      },
      {
        category: "Bathrooms",
        items: ["Deep scrub all surfaces", "Inside cabinets and drawers", "Clean exhaust fans", "Descale fixtures", "Scrub tile grout"],
      },
      {
        category: "All Rooms",
        items: ["Clean inside closets", "Wipe all light switches and outlets", "Clean window sills and tracks", "Spot clean walls", "Clean baseboards throughout"],
      },
      {
        category: "Final Touches",
        items: ["Vacuum all floors", "Mop all hard surfaces", "Final walkthrough", "Touch-up cleaning", "Trash removal"],
      },
    ],
    duration: "5-8 hours",
    recommendedAddons: ["Interior windows", "Garage cleaning", "Carpet shampooing"],
    idealFor: ["Renters moving out", "Home sellers", "New homeowners", "Property managers"],
  },
  {
    id: "post-construction",
    title: "Post-Construction",
    description: "Remove dust and debris after renovations or construction work.",
    longDescription: "Construction leaves behind fine dust that gets everywhere. Our specialized post-construction cleaning removes debris, dust, and residue so you can enjoy your newly renovated space immediately.",
    icon: Building2,
    included: [
      {
        category: "Dust Removal",
        items: ["Remove construction dust from all surfaces", "Clean air vents and returns", "Wipe down walls", "Clean light fixtures", "Dust inside cabinets"],
      },
      {
        category: "Windows & Glass",
        items: ["Remove stickers and labels", "Clean window frames", "Clean glass surfaces", "Remove paint splatters", "Clean mirrors"],
      },
      {
        category: "Floors",
        items: ["Sweep and vacuum debris", "Mop all hard floors", "Clean grout lines", "Remove adhesive residue", "Polish if needed"],
      },
      {
        category: "Details",
        items: ["Clean door frames and handles", "Wipe outlet and switch covers", "Clean appliances", "Final inspection", "Touch-ups as needed"],
      },
    ],
    duration: "6-10 hours",
    recommendedAddons: ["Interior windows", "Inside cabinets", "Pressure washing"],
    idealFor: ["Home renovations", "New construction", "Commercial buildouts", "Property flips"],
  },
  {
    id: "airbnb",
    title: "Airbnb Turnover",
    description: "Quick, thorough cleaning between guests for short-term rentals.",
    longDescription: "Impress your guests with a spotless arrival every time. Our turnover service is designed for quick yet thorough cleaning between bookings, ensuring 5-star reviews.",
    icon: Home,
    included: [
      {
        category: "Quick Deep Clean",
        items: ["Sanitize high-touch surfaces", "Clean kitchen thoroughly", "Scrub bathrooms", "Vacuum and mop floors", "Dust all surfaces"],
      },
      {
        category: "Guest Ready",
        items: ["Fresh linens on beds", "Arrange towels attractively", "Restock essentials", "Set thermostat", "Turn on welcome lights"],
      },
      {
        category: "Inspection",
        items: ["Check for damages", "Report any issues", "Ensure all appliances work", "Test smoke detectors", "Final walkthrough"],
      },
      {
        category: "Presentation",
        items: ["Arrange decor", "Fluff pillows", "Open curtains", "Remove trash", "Ensure photo-ready appearance"],
      },
    ],
    duration: "1.5-3 hours",
    recommendedAddons: ["Laundry service", "Restock supplies"],
    idealFor: ["Airbnb hosts", "VRBO owners", "Property managers", "Vacation rentals"],
  },
  {
    id: "office",
    title: "Office/Small Business",
    description: "Keep your workspace clean and professional for employees and clients.",
    longDescription: "A clean workplace boosts productivity and impresses clients. Our commercial cleaning services are tailored to your business needs, with flexible scheduling that won't disrupt your operations.",
    icon: Building,
    included: [
      {
        category: "Workspaces",
        items: ["Dust and wipe desks", "Sanitize keyboards and phones", "Empty trash cans", "Vacuum carpets", "Clean glass surfaces"],
      },
      {
        category: "Common Areas",
        items: ["Clean reception area", "Wipe down furniture", "Clean conference rooms", "Dust decor and plants", "Vacuum/mop floors"],
      },
      {
        category: "Restrooms",
        items: ["Full sanitization", "Restock supplies", "Clean mirrors", "Mop floors", "Empty trash"],
      },
      {
        category: "Kitchen/Break Room",
        items: ["Clean counters and sink", "Wipe appliance exteriors", "Clean table and chairs", "Take out trash", "Organize as needed"],
      },
    ],
    duration: "Varies by size",
    recommendedAddons: ["Interior windows", "Carpet cleaning", "Floor waxing"],
    idealFor: ["Small offices", "Retail spaces", "Medical offices", "Salons and spas"],
  },
]

const filterOptions = [
  { id: "all", label: "All Services" },
  { id: "residential", label: "Residential" },
  { id: "commercial", label: "Commercial" },
  { id: "specialty", label: "Specialty" },
]

export default function ServicesPage() {
  const [filter, setFilter] = useState("all")

  const filteredServices = services.filter((service) => {
    if (filter === "all") return true
    if (filter === "residential") return ["recurring", "deep-clean"].includes(service.id)
    if (filter === "commercial") return ["office", "airbnb"].includes(service.id)
    if (filter === "specialty") return ["move", "post-construction"].includes(service.id)
    return true
  })

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-28 md:pt-36 pb-16 md:pb-24">
        {/* Hero */}
        <section className="px-4 sm:px-6 lg:px-8 mb-12">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl font-semibold text-foreground mb-4 text-balance">
              Our Cleaning Services
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              From routine maintenance to deep cleaning transformations, we have a service perfectly suited to your needs.
            </p>
          </div>
        </section>

        {/* Filter pills */}
        <section className="px-4 sm:px-6 lg:px-8 mb-12">
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-wrap justify-center gap-2">
              {filterOptions.map((option) => (
                <button
                  key={option.id}
                  onClick={() => setFilter(option.id)}
                  className={cn(
                    "px-4 py-2 rounded-full text-sm font-medium transition-all duration-200",
                    filter === option.id
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground hover:bg-muted/80"
                  )}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Services list */}
        <section className="px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto space-y-8">
            {filteredServices.map((service) => (
              <Card 
                key={service.id} 
                id={service.id}
                className="border-0 shadow-lg overflow-hidden scroll-mt-32"
              >
                <div className="p-6 md:p-8">
                  {/* Service header */}
                  <div className="flex flex-col md:flex-row md:items-start gap-6 mb-6">
                    <div className="p-4 rounded-xl bg-primary/10 text-primary self-start">
                      <service.icon className="w-8 h-8" />
                    </div>
                    <div className="flex-1">
                      <h2 className="font-serif text-2xl font-semibold text-foreground mb-2">
                        {service.title}
                      </h2>
                      <p className="text-muted-foreground mb-4">
                        {service.longDescription}
                      </p>
                      <div className="flex flex-wrap items-center gap-4 text-sm">
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Clock className="w-4 h-4" />
                          <span>Typical duration: {service.duration}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* What's included accordion */}
                  <div className="mb-6">
                    <h3 className="font-semibold text-foreground mb-3">What&apos;s Included</h3>
                    <Accordion type="single" collapsible className="w-full">
                      {service.included.map((category, index) => (
                        <AccordionItem key={category.category} value={`item-${index}`}>
                          <AccordionTrigger className="text-left hover:no-underline">
                            {category.category}
                          </AccordionTrigger>
                          <AccordionContent>
                            <ul className="grid sm:grid-cols-2 gap-2 pt-2">
                              {category.items.map((item) => (
                                <li key={item} className="flex items-center gap-2 text-sm text-muted-foreground">
                                  <Check className="w-4 h-4 text-primary flex-shrink-0" />
                                  {item}
                                </li>
                              ))}
                            </ul>
                          </AccordionContent>
                        </AccordionItem>
                      ))}
                    </Accordion>
                  </div>

                  {/* Ideal for */}
                  <div className="mb-6">
                    <h3 className="font-semibold text-foreground mb-3">Ideal For</h3>
                    <div className="flex flex-wrap gap-2">
                      {service.idealFor.map((tag) => (
                        <Badge key={tag} variant="secondary" className="bg-muted">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Add-ons */}
                  <div className="mb-6">
                    <h3 className="font-semibold text-foreground mb-3">Recommended Add-ons</h3>
                    <div className="flex flex-wrap gap-2">
                      {service.recommendedAddons.map((addon) => (
                        <Badge key={addon} variant="outline" className="border-primary/30 text-primary">
                          + {addon}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* CTA */}
                  <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-border">
                    <Button asChild className="bg-primary hover:bg-primary/90">
                      <Link href="/pricing">
                        Build plan for {service.title}
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Link>
                    </Button>
                    <Button asChild variant="outline">
                      <Link href="/contact">
                        Request a Quote
                      </Link>
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="px-4 sm:px-6 lg:px-8 mt-16">
          <div className="max-w-3xl mx-auto text-center">
            <Card className="p-8 md:p-12 border-0 shadow-xl bg-gradient-to-br from-mint-light to-coral-light">
              <h2 className="font-serif text-2xl md:text-3xl font-semibold text-foreground mb-4">
                Not sure which service you need?
              </h2>
              <p className="text-muted-foreground mb-6">
                Use our interactive plan builder to get a personalized recommendation and instant estimate.
              </p>
              <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
                <Link href="/pricing">
                  Build My Cleaning Plan
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
            </Card>
          </div>
        </section>
      </main>

      <Footer />
      <MobileCallButton />
    </div>
  )
}
