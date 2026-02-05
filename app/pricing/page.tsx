"use client"

import { useState } from "react"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { MobileCallButton } from "@/components/mobile-call-button"
import { PlanBuilder, type PlanData } from "@/components/plan-builder"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Toaster } from "@/components/ui/toaster"
import { Check, X, ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"

const tiers = [
  {
    name: "Starter",
    description: "Essential cleaning for smaller spaces",
    priceFrom: 89,
    features: {
      "Surface cleaning": true,
      "Bathroom sanitization": true,
      "Kitchen wipe-down": true,
      "Floor vacuuming": true,
      "Floor mopping": false,
      "Detailed dusting": false,
      "Bed making": false,
      "Appliance exteriors": false,
      "Baseboards": false,
      "Interior windows": false,
      "Inside appliances": false,
      "Priority scheduling": false,
    },
  },
  {
    name: "Standard",
    description: "Our most popular comprehensive clean",
    priceFrom: 149,
    popular: true,
    features: {
      "Surface cleaning": true,
      "Bathroom sanitization": true,
      "Kitchen wipe-down": true,
      "Floor vacuuming": true,
      "Floor mopping": true,
      "Detailed dusting": true,
      "Bed making": true,
      "Appliance exteriors": true,
      "Baseboards": false,
      "Interior windows": false,
      "Inside appliances": false,
      "Priority scheduling": false,
    },
  },
  {
    name: "Premium",
    description: "Deep cleaning with all the extras",
    priceFrom: 229,
    features: {
      "Surface cleaning": true,
      "Bathroom sanitization": true,
      "Kitchen wipe-down": true,
      "Floor vacuuming": true,
      "Floor mopping": true,
      "Detailed dusting": true,
      "Bed making": true,
      "Appliance exteriors": true,
      "Baseboards": true,
      "Interior windows": true,
      "Inside appliances": true,
      "Priority scheduling": true,
    },
  },
]

const featureOrder = [
  "Surface cleaning",
  "Bathroom sanitization",
  "Kitchen wipe-down",
  "Floor vacuuming",
  "Floor mopping",
  "Detailed dusting",
  "Bed making",
  "Appliance exteriors",
  "Baseboards",
  "Interior windows",
  "Inside appliances",
  "Priority scheduling",
]

const faqs = [
  {
    question: "How is pricing determined?",
    answer: "Our pricing is based on several factors: the size of your home, the type of service you need, the frequency of cleaning, and any additional add-ons you select. Use our estimator above to get a personalized quote based on your specific needs.",
  },
  {
    question: "Do you require a deposit?",
    answer: "For first-time clients, we may request a small deposit to secure your booking. Regular recurring clients typically don't need to pay deposits. We'll discuss payment terms when confirming your appointment.",
  },
  {
    question: "What's your cancellation policy?",
    answer: "We understand plans change! We ask for at least 24 hours notice for cancellations or rescheduling. Cancellations with less than 24 hours notice may incur a small fee to cover our team's time.",
  },
  {
    question: "Do you bring your own supplies?",
    answer: "Yes! We bring all necessary cleaning supplies and equipment. If you have specific products you'd like us to use, or if you require eco-friendly options, just let us know and we'll accommodate your preferences.",
  },
  {
    question: "Do you clean homes with pets?",
    answer: "Absolutely! We love pets. We just ask that you let us know in advance so we can plan accordingly. Our pet hair treatment add-on is perfect for homes with furry friends.",
  },
  {
    question: "How do I provide access to my home?",
    answer: "You can be home during the cleaning, leave a key in a secure location, provide a door code, or arrange key pickup. We'll discuss the best option for you when confirming your booking. All our team members are thoroughly vetted and insured.",
  },
  {
    question: "What if I'm not satisfied with the cleaning?",
    answer: "Your satisfaction is our priority. If you're not completely happy with any aspect of our service, let us know within 24 hours and we'll make it right at no additional charge.",
  },
]

export default function PricingPage() {
  const [planData, setPlanData] = useState<PlanData | null>(null)

  const handlePlanComplete = (data: PlanData) => {
    setPlanData(data)
    // Scroll to contact section or navigate
    window.location.href = "/contact"
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-28 md:pt-36 pb-16 md:pb-24">
        {/* Hero */}
        <section className="px-4 sm:px-6 lg:px-8 mb-12">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl font-semibold text-foreground mb-4 text-balance">
              Transparent Pricing
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Get an instant estimate for your cleaning needs. No hidden fees, no surprises.
            </p>
          </div>
        </section>

        {/* Plan Builder / Estimator */}
        <section className="px-4 sm:px-6 lg:px-8 mb-16">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-6">
              <h2 className="font-serif text-xl font-semibold text-foreground mb-2">
                Build Your Custom Plan
              </h2>
              <p className="text-sm text-muted-foreground">
                Answer a few questions to get your personalized estimate
              </p>
            </div>
            <PlanBuilder onComplete={handlePlanComplete} />
          </div>
        </section>

        {/* Comparison Table */}
        <section className="px-4 sm:px-6 lg:px-8 mb-16">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-10">
              <h2 className="font-serif text-2xl md:text-3xl font-semibold text-foreground mb-3">
                Compare Our Service Tiers
              </h2>
              <p className="text-muted-foreground">
                See what&apos;s included at each level
              </p>
            </div>

            {/* Mobile view - cards */}
            <div className="md:hidden space-y-6">
              {tiers.map((tier) => (
                <Card 
                  key={tier.name}
                  className={cn(
                    "p-6 border-0 shadow-lg",
                    tier.popular && "ring-2 ring-primary"
                  )}
                >
                  {tier.popular && (
                    <span className="inline-block px-3 py-1 rounded-full bg-primary text-primary-foreground text-xs font-medium mb-4">
                      Most Popular
                    </span>
                  )}
                  <h3 className="font-serif text-xl font-semibold text-foreground">{tier.name}</h3>
                  <p className="text-sm text-muted-foreground mb-4">{tier.description}</p>
                  <p className="text-2xl font-bold text-foreground mb-4">
                    From ${tier.priceFrom}
                  </p>
                  <ul className="space-y-2">
                    {featureOrder.map((feature) => (
                      <li key={feature} className="flex items-center gap-2 text-sm">
                        {tier.features[feature as keyof typeof tier.features] ? (
                          <Check className="w-4 h-4 text-primary" />
                        ) : (
                          <X className="w-4 h-4 text-muted-foreground/30" />
                        )}
                        <span className={tier.features[feature as keyof typeof tier.features] ? "text-foreground" : "text-muted-foreground/50"}>
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </Card>
              ))}
            </div>

            {/* Desktop view - table */}
            <div className="hidden md:block">
              <Card className="border-0 shadow-lg overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="text-left p-4 font-medium text-muted-foreground">Features</th>
                        {tiers.map((tier) => (
                          <th key={tier.name} className="p-4 text-center">
                            <div className={cn(
                              "relative",
                              tier.popular && "-mt-2 pt-2"
                            )}>
                              {tier.popular && (
                                <span className="absolute -top-4 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-primary text-primary-foreground text-xs font-medium whitespace-nowrap">
                                  Most Popular
                                </span>
                              )}
                              <p className="font-serif text-lg font-semibold text-foreground">{tier.name}</p>
                              <p className="text-sm text-muted-foreground">{tier.description}</p>
                              <p className="text-xl font-bold text-foreground mt-2">From ${tier.priceFrom}</p>
                            </div>
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {featureOrder.map((feature, index) => (
                        <tr key={feature} className={index % 2 === 0 ? "bg-muted/30" : ""}>
                          <td className="p-4 text-sm text-foreground">{feature}</td>
                          {tiers.map((tier) => (
                            <td key={`${tier.name}-${feature}`} className="p-4 text-center">
                              {tier.features[feature as keyof typeof tier.features] ? (
                                <Check className="w-5 h-5 text-primary mx-auto" />
                              ) : (
                                <X className="w-5 h-5 text-muted-foreground/30 mx-auto" />
                              )}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                    <tfoot>
                      <tr className="border-t border-border">
                        <td className="p-4"></td>
                        {tiers.map((tier) => (
                          <td key={`${tier.name}-cta`} className="p-4 text-center">
                            <Button 
                              asChild 
                              variant={tier.popular ? "default" : "outline"}
                              className={tier.popular ? "bg-primary hover:bg-primary/90" : ""}
                            >
                              <Link href="/contact">
                                Get Started
                              </Link>
                            </Button>
                          </td>
                        ))}
                      </tr>
                    </tfoot>
                  </table>
                </div>
              </Card>
            </div>

            <p className="text-center text-sm text-muted-foreground mt-6">
              Prices shown are starting points for a typical 2-bedroom home. Final pricing depends on home size, condition, and selected add-ons.
            </p>
          </div>
        </section>

        {/* FAQ */}
        <section className="px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-10">
              <h2 className="font-serif text-2xl md:text-3xl font-semibold text-foreground mb-3">
                Frequently Asked Questions
              </h2>
              <p className="text-muted-foreground">
                Everything you need to know about our pricing and policies
              </p>
            </div>

            <Card className="border-0 shadow-lg p-6">
              <Accordion type="single" collapsible className="w-full">
                {faqs.map((faq, index) => (
                  <AccordionItem key={index} value={`faq-${index}`}>
                    <AccordionTrigger className="text-left hover:no-underline">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </Card>
          </div>
        </section>

        {/* CTA */}
        <section className="px-4 sm:px-6 lg:px-8 mt-16">
          <div className="max-w-3xl mx-auto text-center">
            <Card className="p-8 md:p-12 border-0 shadow-xl bg-gradient-to-br from-mint-light to-card">
              <h2 className="font-serif text-2xl md:text-3xl font-semibold text-foreground mb-4">
                Ready to book your cleaning?
              </h2>
              <p className="text-muted-foreground mb-6">
                Get in touch today and we&apos;ll have your home sparkling in no time.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
                  <Link href="/contact">
                    Book Now
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <a href="tel:7542936778">
                    Call (754) 293-6778
                  </a>
                </Button>
              </div>
            </Card>
          </div>
        </section>
      </main>

      <Footer />
      <MobileCallButton />
      <Toaster />
    </div>
  )
}
