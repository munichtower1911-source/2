"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { MobileCallButton } from "@/components/mobile-call-button"
import { PlanBuilder, type PlanData } from "@/components/plan-builder"
import { ServicesBento } from "@/components/services-bento"
import { BeforeAfter } from "@/components/before-after"
import { TrustSection } from "@/components/trust-section"
import { PricingSnapshot } from "@/components/pricing-snapshot"
import { ServiceAreaSection } from "@/components/service-area-section"
import { ContactSection } from "@/components/contact-section"
import { Badge } from "@/components/ui/badge"
import { Toaster } from "@/components/ui/toaster"
import { Check, Star, Shield, Clock } from "lucide-react"

const proofChips = [
  { icon: Star, label: "5-Star Rated" },
  { icon: Shield, label: "Fully Insured" },
  { icon: Clock, label: "Same-Day Available" },
]

export default function HomePage() {
  const [planData, setPlanData] = useState<PlanData | null>(null)

  const handlePlanComplete = (data: PlanData) => {
    setPlanData(data)
    // Scroll to contact section
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main>
        {/* Hero Section: Plan Builder + Editorial */}
        <section className="pt-28 md:pt-36 pb-16 md:pb-24 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
              {/* Left: Plan Builder */}
              <div className="order-2 lg:order-1">
                <div className="sticky top-28">
                  <p className="text-sm font-medium text-primary mb-2">Start here</p>
                  <h1 className="font-serif text-3xl md:text-4xl font-semibold text-foreground mb-4 text-balance">
                    Build Your Cleaning Plan
                  </h1>
                  <p className="text-muted-foreground mb-6">
                    Tell us about your home and get an instant estimate. No commitment required.
                  </p>
                  <PlanBuilder onComplete={handlePlanComplete} />
                </div>
              </div>

              {/* Right: Editorial "Why we clean differently" */}
              <div className="order-1 lg:order-2 lg:pl-8">
                <div className="space-y-8">
                  <div>
                    <Badge variant="secondary" className="mb-4 bg-coral-light text-foreground">
                      North Port, FL
                    </Badge>
                    <h2 className="font-serif text-2xl md:text-3xl font-semibold text-foreground mb-4 text-balance">
                      Why We Clean Differently
                    </h2>
                    <p className="text-muted-foreground leading-relaxed">
                      We&apos;re not just another cleaning company. We&apos;re your neighbors, committed to making your home a place of comfort and peace. Every clean is personal because your satisfaction is our reputation.
                    </p>
                  </div>

                  {/* Story points */}
                  <div className="space-y-4">
                    <div className="flex items-start gap-4 p-4 rounded-xl bg-muted/50">
                      <div className="p-2 rounded-lg bg-primary/10 text-primary">
                        <Check className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-medium text-foreground">Consistent Quality</h3>
                        <p className="text-sm text-muted-foreground">Same trusted team, same exceptional results, every single time.</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4 p-4 rounded-xl bg-muted/50">
                      <div className="p-2 rounded-lg bg-primary/10 text-primary">
                        <Check className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-medium text-foreground">Flexible Scheduling</h3>
                        <p className="text-sm text-muted-foreground">Your schedule matters. We work around your life, not the other way around.</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4 p-4 rounded-xl bg-muted/50">
                      <div className="p-2 rounded-lg bg-primary/10 text-primary">
                        <Check className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-medium text-foreground">Transparent Pricing</h3>
                        <p className="text-sm text-muted-foreground">No hidden fees, no surprises. What we quote is what you pay.</p>
                      </div>
                    </div>
                  </div>

                  {/* Proof chips */}
                  <div className="flex flex-wrap gap-3">
                    {proofChips.map((chip) => (
                      <div
                        key={chip.label}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-mint-light text-primary text-sm font-medium"
                      >
                        <chip.icon className="w-4 h-4" />
                        {chip.label}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Before/After Section */}
        <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-muted/30">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-10">
              <h2 className="font-serif text-2xl md:text-3xl font-semibold text-foreground mb-3 text-balance">
                See the Transformation
              </h2>
              <p className="text-muted-foreground">
                Every space has potential. We help you discover it.
              </p>
            </div>
            <BeforeAfter />
          </div>
        </section>

        {/* Services Bento Grid */}
        <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-10">
              <h2 className="font-serif text-2xl md:text-3xl font-semibold text-foreground mb-3 text-balance">
                Services Tailored to Your Needs
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                From regular maintenance to deep cleaning transformations, we have a service that fits your lifestyle.
              </p>
            </div>
            <ServicesBento />
          </div>
        </section>

        {/* Trust & Proof Section */}
        <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-muted/30">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-10">
              <h2 className="font-serif text-2xl md:text-3xl font-semibold text-foreground mb-3 text-balance">
                The Local Girl Quality Checklist
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Every clean meets our high standards. Here&apos;s what you can always expect.
              </p>
            </div>
            <TrustSection />
          </div>
        </section>

        {/* Pricing Snapshot */}
        <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-10">
              <h2 className="font-serif text-2xl md:text-3xl font-semibold text-foreground mb-3 text-balance">
                Simple, Transparent Pricing
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Choose a starting point or build a custom plan that fits your exact needs.
              </p>
            </div>
            <PricingSnapshot />
          </div>
        </section>

        {/* Service Area */}
        <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-muted/30">
          <div className="max-w-6xl mx-auto">
            <ServiceAreaSection />
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-16 md:py-24 px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-10">
              <h2 className="font-serif text-2xl md:text-3xl font-semibold text-foreground mb-3 text-balance">
                Ready to Get Started?
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Request a booking and we&apos;ll get back to you within 24 hours to confirm your appointment.
              </p>
            </div>
            <ContactSection planData={planData} />
          </div>
        </section>
      </main>

      <Footer />
      <MobileCallButton />
      <Toaster />
    </div>
  )
}
