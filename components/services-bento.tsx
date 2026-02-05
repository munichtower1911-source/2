"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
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
import Link from "next/link"

interface Service {
  id: string
  title: string
  description: string
  icon: React.ElementType
  included: string[]
  duration: string
  recommendedAddons: string[]
  idealFor: string[]
  size: "large" | "medium" | "small"
}

const services: Service[] = [
  {
    id: "deep-clean",
    title: "Deep Clean",
    description: "A thorough top-to-bottom cleaning that reaches every corner of your home.",
    icon: Sparkles,
    included: [
      "All standard cleaning tasks",
      "Baseboards and door frames",
      "Light fixtures and ceiling fans",
      "Inside window sills",
      "Cabinet exteriors",
      "Behind furniture",
    ],
    duration: "4-6 hours",
    recommendedAddons: ["Inside fridge", "Inside oven", "Interior windows"],
    idealFor: ["Seasonal refresh", "Pre-event prep", "New homeowners"],
    size: "large",
  },
  {
    id: "recurring",
    title: "Recurring Clean",
    description: "Regular maintenance cleaning to keep your home consistently fresh.",
    icon: RefreshCw,
    included: [
      "Dusting all surfaces",
      "Vacuuming and mopping",
      "Kitchen sanitization",
      "Bathroom deep clean",
      "Bed making",
      "Trash removal",
    ],
    duration: "2-4 hours",
    recommendedAddons: ["Laundry service", "Inside fridge"],
    idealFor: ["Busy professionals", "Families", "Anyone who values consistency"],
    size: "large",
  },
  {
    id: "move",
    title: "Move In/Out",
    description: "Make your old place sparkle or your new home feel fresh.",
    icon: Truck,
    included: [
      "Deep clean of all rooms",
      "Inside all cabinets and drawers",
      "Appliance cleaning",
      "Closet cleaning",
      "Wall spot cleaning",
      "Window sills and tracks",
    ],
    duration: "5-8 hours",
    recommendedAddons: ["Interior windows", "Inside oven", "Inside fridge"],
    idealFor: ["Renters", "Home sellers", "New homeowners"],
    size: "medium",
  },
  {
    id: "post-construction",
    title: "Post-Construction",
    description: "Remove dust and debris after renovations or construction work.",
    icon: Building2,
    included: [
      "Construction dust removal",
      "Surface cleaning",
      "Window cleaning",
      "Floor deep cleaning",
      "Fixture cleaning",
      "Final polish",
    ],
    duration: "6-10 hours",
    recommendedAddons: ["Interior windows", "Inside cabinets"],
    idealFor: ["Homeowners after renovation", "Contractors", "Property managers"],
    size: "medium",
  },
  {
    id: "airbnb",
    title: "Airbnb Turnover",
    description: "Quick, thorough cleaning between guests for short-term rentals.",
    icon: Home,
    included: [
      "Complete surface cleaning",
      "Fresh linens setup",
      "Restocking essentials",
      "Trash removal",
      "Quick inspection",
      "Guest-ready presentation",
    ],
    duration: "1.5-3 hours",
    recommendedAddons: ["Laundry service"],
    idealFor: ["Airbnb hosts", "VRBO owners", "Property managers"],
    size: "small",
  },
  {
    id: "office",
    title: "Office/Small Business",
    description: "Keep your workspace clean and professional for employees and clients.",
    icon: Building,
    included: [
      "Desk and surface cleaning",
      "Common area maintenance",
      "Restroom sanitization",
      "Floor care",
      "Trash and recycling",
      "Kitchen/break room",
    ],
    duration: "Varies by size",
    recommendedAddons: ["Interior windows"],
    idealFor: ["Small offices", "Retail spaces", "Medical offices"],
    size: "small",
  },
]

export function ServicesBento() {
  const [selectedService, setSelectedService] = useState<Service | null>(null)

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 auto-rows-fr">
        {services.map((service, index) => (
          <Card
            key={service.id}
            className={cn(
              "group cursor-pointer border-0 shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden",
              "bg-gradient-to-br from-card to-muted/30",
              service.size === "large" && "lg:col-span-2 lg:row-span-2",
              service.size === "medium" && "lg:col-span-2",
              index === 0 && "bg-gradient-to-br from-mint-light to-card",
              index === 1 && "bg-gradient-to-br from-coral-light to-card",
            )}
            onClick={() => setSelectedService(service)}
          >
            <div className={cn(
              "h-full flex flex-col justify-between p-6",
              service.size === "large" && "p-8"
            )}>
              <div>
                <div className={cn(
                  "inline-flex p-3 rounded-xl mb-4 transition-colors",
                  "bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground"
                )}>
                  <service.icon className={cn(
                    "w-6 h-6",
                    service.size === "large" && "w-8 h-8"
                  )} />
                </div>
                <h3 className={cn(
                  "font-serif font-semibold text-foreground mb-2",
                  service.size === "large" ? "text-2xl" : "text-lg"
                )}>
                  {service.title}
                </h3>
                <p className={cn(
                  "text-muted-foreground",
                  service.size === "large" ? "text-base" : "text-sm"
                )}>
                  {service.description}
                </p>
              </div>
              
              <div className="mt-4 flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Clock className="w-4 h-4" />
                  <span>{service.duration}</span>
                </div>
                <span className="text-primary font-medium text-sm group-hover:underline">
                  Learn more
                </span>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <Dialog open={!!selectedService} onOpenChange={() => setSelectedService(null)}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <div className="flex items-center gap-3">
              {selectedService && (
                <div className="p-3 rounded-xl bg-primary/10 text-primary">
                  <selectedService.icon className="w-6 h-6" />
                </div>
              )}
              <DialogTitle className="font-serif text-2xl">
                {selectedService?.title}
              </DialogTitle>
            </div>
          </DialogHeader>
          
          {selectedService && (
            <div className="space-y-6 mt-4">
              <p className="text-muted-foreground">{selectedService.description}</p>
              
              <div>
                <h4 className="font-semibold text-foreground mb-3">What&apos;s Included</h4>
                <ul className="space-y-2">
                  {selectedService.included.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Check className="w-4 h-4 text-primary flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-semibold text-foreground mb-3">Ideal For</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedService.idealFor.map((tag) => (
                    <Badge key={tag} variant="secondary" className="bg-muted">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-foreground mb-3">Recommended Add-ons</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedService.recommendedAddons.map((addon) => (
                    <Badge key={addon} variant="outline" className="border-primary/30 text-primary">
                      + {addon}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-border">
                <div className="text-sm text-muted-foreground">
                  <Clock className="w-4 h-4 inline mr-1" />
                  Typical duration: {selectedService.duration}
                </div>
                <Button asChild className="bg-primary hover:bg-primary/90">
                  <Link href="/pricing">
                    Build plan
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  )
}
