"use client"

import { useState } from "react"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { MobileCallButton } from "@/components/mobile-call-button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { MapPin, Search, Check, Info, ArrowRight, MessageCircle } from "lucide-react"
import { cn } from "@/lib/utils"

const primaryAreas = [
  { name: "North Port", highlight: true },
  { name: "Port Charlotte", highlight: false },
  { name: "Englewood", highlight: false },
  { name: "Venice", highlight: false },
]

const extendedAreas = [
  "Nokomis",
  "Osprey", 
  "Sarasota",
  "Punta Gorda",
  "Rotonda West",
  "Murdock",
  "South Venice",
  "Warm Mineral Springs",
  "Myakka City",
  "Laurel",
]

const faqs = [
  {
    question: "Do you charge extra for travel outside North Port?",
    answer: "For locations within our primary service area (North Port, Port Charlotte, Englewood, and Venice), there are no additional travel fees. For extended service areas, a small travel fee may apply depending on distance. We'll always let you know upfront before booking.",
  },
  {
    question: "How far will you travel for service?",
    answer: "We primarily serve Sarasota County and the surrounding areas. If you're unsure whether we service your location, use our address checker above or contact us directly. We're always happy to discuss options for areas just outside our usual range.",
  },
  {
    question: "Can I request service in a new area?",
    answer: "If you're located in an area we don't currently service, reach out to us! As we grow, we're expanding our service area. We may be able to accommodate your request or add your area to our future expansion plans.",
  },
  {
    question: "Do you service commercial properties in all areas?",
    answer: "Commercial cleaning services are available throughout our service area. For larger commercial projects or properties in extended areas, please contact us for a custom quote and availability.",
  },
]

export default function ServiceAreaPage() {
  const [address, setAddress] = useState("")
  const [checked, setChecked] = useState(false)
  const [inArea, setInArea] = useState(false)

  const allAreas = [...primaryAreas.map(a => a.name), ...extendedAreas]

  const handleCheck = () => {
    const lowercaseAddress = address.toLowerCase()
    const isInArea = allAreas.some(area => 
      lowercaseAddress.includes(area.toLowerCase())
    )
    setInArea(isInArea || address.length > 10)
    setChecked(true)
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-28 md:pt-36 pb-16 md:pb-24">
        {/* Hero */}
        <section className="px-4 sm:px-6 lg:px-8 mb-12">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl font-semibold text-foreground mb-4 text-balance">
              Areas We Serve
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Based in North Port, FL, we proudly serve homes and businesses throughout Sarasota County and surrounding communities.
            </p>
          </div>
        </section>

        {/* Map-style visual + Address checker */}
        <section className="px-4 sm:px-6 lg:px-8 mb-16">
          <div className="max-w-5xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8 items-stretch">
              {/* Map visualization */}
              <Card className="aspect-square md:aspect-auto border-0 shadow-lg overflow-hidden bg-gradient-to-br from-mint-light via-card to-coral-light relative min-h-[300px]">
                <div className="absolute inset-0 p-8 flex flex-col justify-between">
                  {/* Abstract map lines */}
                  <div className="space-y-3">
                    <div className="h-1 w-3/4 bg-primary/20 rounded-full" />
                    <div className="h-1 w-1/2 bg-primary/10 rounded-full ml-12" />
                    <div className="h-1 w-2/3 bg-coral/20 rounded-full ml-6" />
                    <div className="h-1 w-1/3 bg-primary/15 rounded-full ml-20" />
                  </div>

                  {/* Center marker */}
                  <div className="flex items-center justify-center flex-1">
                    <div className="relative">
                      <div className="absolute -inset-12 rounded-full bg-primary/10 animate-ping" style={{ animationDuration: '3s' }} />
                      <div className="absolute -inset-8 rounded-full bg-primary/15" />
                      <div className="absolute -inset-4 rounded-full bg-primary/20" />
                      <div className="relative p-4 rounded-full bg-primary text-primary-foreground shadow-xl">
                        <MapPin className="w-10 h-10" />
                      </div>
                    </div>
                  </div>

                  {/* Location label */}
                  <div className="text-center">
                    <p className="text-sm text-muted-foreground mb-1">Headquartered in</p>
                    <p className="font-serif text-2xl font-semibold text-foreground">North Port, FL</p>
                    <p className="text-sm text-muted-foreground">34286</p>
                  </div>
                </div>
              </Card>

              {/* Address checker */}
              <div className="space-y-6">
                <Card className="p-6 border-0 shadow-lg">
                  <h2 className="font-serif text-xl font-semibold text-foreground mb-2">
                    Check Your Address
                  </h2>
                  <p className="text-sm text-muted-foreground mb-4">
                    Enter your address or city to see if we service your area.
                  </p>
                  
                  <div className="space-y-4">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input
                        value={address}
                        onChange={(e) => {
                          setAddress(e.target.value)
                          setChecked(false)
                        }}
                        onKeyDown={(e) => e.key === "Enter" && address && handleCheck()}
                        placeholder="Enter your address or city"
                        className="pl-9"
                      />
                    </div>
                    <Button 
                      onClick={handleCheck}
                      disabled={!address}
                      className="w-full bg-primary hover:bg-primary/90"
                    >
                      Check Availability
                    </Button>
                    
                    {checked && (
                      <div className={cn(
                        "p-4 rounded-xl flex items-start gap-3",
                        inArea ? "bg-mint-light" : "bg-coral-light"
                      )}>
                        {inArea ? (
                          <>
                            <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                            <div>
                              <p className="font-medium text-foreground">Great news! We service your area.</p>
                              <p className="text-sm text-muted-foreground mt-1">
                                Ready to get started?{" "}
                                <Link href="/contact" className="text-primary hover:underline">
                                  Book your cleaning today
                                </Link>
                              </p>
                            </div>
                          </>
                        ) : (
                          <>
                            <Info className="w-5 h-5 text-foreground/70 flex-shrink-0 mt-0.5" />
                            <div>
                              <p className="font-medium text-foreground">We may still be able to help!</p>
                              <p className="text-sm text-muted-foreground mt-1">
                                Contact us to discuss service options for your area.{" "}
                                <Link href="/contact" className="text-primary hover:underline">
                                  Get in touch
                                </Link>
                              </p>
                            </div>
                          </>
                        )}
                      </div>
                    )}
                  </div>
                </Card>

                {/* Quick stats */}
                <div className="grid grid-cols-2 gap-4">
                  <Card className="p-4 border-0 shadow-md text-center">
                    <p className="text-3xl font-serif font-bold text-primary">10+</p>
                    <p className="text-sm text-muted-foreground">Communities Served</p>
                  </Card>
                  <Card className="p-4 border-0 shadow-md text-center">
                    <p className="text-3xl font-serif font-bold text-primary">30mi</p>
                    <p className="text-sm text-muted-foreground">Service Radius</p>
                  </Card>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Service Areas List */}
        <section className="px-4 sm:px-6 lg:px-8 mb-16">
          <div className="max-w-4xl mx-auto">
            {/* Primary areas */}
            <div className="mb-10">
              <h2 className="font-serif text-xl font-semibold text-foreground mb-4 text-center">
                Primary Service Areas
              </h2>
              <p className="text-center text-muted-foreground mb-6">
                No additional travel fees for these locations
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                {primaryAreas.map((area) => (
                  <Badge 
                    key={area.name}
                    className={cn(
                      "px-4 py-2 text-base",
                      area.highlight 
                        ? "bg-primary text-primary-foreground" 
                        : "bg-mint-light text-primary"
                    )}
                  >
                    <MapPin className="w-4 h-4 mr-2" />
                    {area.name}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Extended areas */}
            <div>
              <h2 className="font-serif text-xl font-semibold text-foreground mb-4 text-center">
                Extended Service Areas
              </h2>
              <p className="text-center text-muted-foreground mb-6">
                Small travel fee may apply
              </p>
              <div className="flex flex-wrap justify-center gap-2">
                {extendedAreas.map((area) => (
                  <Badge 
                    key={area}
                    variant="secondary"
                    className="bg-muted hover:bg-muted/80"
                  >
                    {area}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="px-4 sm:px-6 lg:px-8 mb-16">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="font-serif text-2xl font-semibold text-foreground mb-3">
                Service Area FAQs
              </h2>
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
        <section className="px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <Card className="p-8 md:p-12 border-0 shadow-xl bg-gradient-to-br from-coral-light to-card text-center">
              <MessageCircle className="w-12 h-12 text-primary mx-auto mb-4" />
              <h2 className="font-serif text-2xl md:text-3xl font-semibold text-foreground mb-4">
                Not sure if we serve your area?
              </h2>
              <p className="text-muted-foreground mb-6">
                Reach out and let us know where you&apos;re located. We&apos;re always happy to discuss options!
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
                  <Link href="/contact">
                    Contact Us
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
    </div>
  )
}
