"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Check, ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"
import Link from "next/link"

const tiers = [
  {
    name: "Starter",
    description: "Essential cleaning for smaller spaces",
    priceFrom: 89,
    features: [
      "Basic surface cleaning",
      "Bathroom sanitization",
      "Kitchen wipe-down",
      "Floor vacuuming",
      "Trash removal",
    ],
    popular: false,
  },
  {
    name: "Standard",
    description: "Our most popular comprehensive clean",
    priceFrom: 149,
    features: [
      "Everything in Starter",
      "Detailed dusting",
      "Mopping all floors",
      "Bed making",
      "Appliance exteriors",
      "Light organization",
    ],
    popular: true,
  },
  {
    name: "Premium",
    description: "Deep cleaning with all the extras",
    priceFrom: 229,
    features: [
      "Everything in Standard",
      "Inside appliances",
      "Baseboards & trim",
      "Interior windows",
      "Cabinet organization",
      "Priority scheduling",
    ],
    popular: false,
  },
]

export function PricingSnapshot() {
  return (
    <div className="space-y-6">
      <div className="grid md:grid-cols-3 gap-6">
        {tiers.map((tier) => (
          <Card
            key={tier.name}
            className={cn(
              "relative p-6 border-0 shadow-lg transition-all duration-300 hover:shadow-xl",
              tier.popular && "ring-2 ring-primary shadow-xl scale-105"
            )}
          >
            {tier.popular && (
              <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground">
                Most Popular
              </Badge>
            )}
            
            <div className="space-y-4">
              <div>
                <h3 className="font-serif text-xl font-semibold text-foreground">{tier.name}</h3>
                <p className="text-sm text-muted-foreground mt-1">{tier.description}</p>
              </div>

              <div className="py-4 border-y border-border">
                <p className="text-sm text-muted-foreground">Starting from</p>
                <p className="text-3xl font-serif font-bold text-foreground">
                  ${tier.priceFrom}
                </p>
              </div>

              <ul className="space-y-3">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <Check className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                    {feature}
                  </li>
                ))}
              </ul>

              <Button 
                asChild 
                variant={tier.popular ? "default" : "outline"} 
                className={cn(
                  "w-full",
                  tier.popular && "bg-primary hover:bg-primary/90"
                )}
              >
                <Link href="/pricing">
                  Get Started
                </Link>
              </Button>
            </div>
          </Card>
        ))}
      </div>

      <p className="text-center text-sm text-muted-foreground">
        Final price depends on home size, condition, and selected add-ons.{" "}
        <Link href="/pricing" className="text-primary hover:underline inline-flex items-center gap-1">
          Use our estimator for a custom quote
          <ArrowRight className="w-3 h-3" />
        </Link>
      </p>
    </div>
  )
}
