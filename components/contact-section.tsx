"use client"

import { useState, type FormEvent } from "react"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock,
  Send,
  CheckCircle
} from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import type { PlanData } from "./plan-builder"

interface ContactSectionProps {
  planData?: PlanData | null
}

export function ContactSection({ planData }: ContactSectionProps) {
  const { toast } = useToast()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    preferredDate: "",
    preferredTime: "",
    notes: planData ? `Service: ${planData.serviceType}\nHome Size: ${planData.homeSize}\nFrequency: ${planData.frequency}\nAdd-ons: ${planData.addons.join(", ")}\nEstimated: $${planData.estimatedPrice.min}-$${planData.estimatedPrice.max}` : "",
  })

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate submission
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    setIsSubmitting(false)
    setSubmitted(true)
    toast({
      title: "Request Submitted!",
      description: "We'll get back to you within 24 hours.",
    })
  }

  const updateField = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  if (submitted) {
    return (
      <div className="grid md:grid-cols-2 gap-8">
        <Card className="p-8 border-0 shadow-lg bg-mint-light">
          <div className="text-center space-y-4">
            <div className="inline-flex p-4 rounded-full bg-primary/20">
              <CheckCircle className="w-12 h-12 text-primary" />
            </div>
            <h3 className="font-serif text-2xl font-semibold text-foreground">Thank You!</h3>
            <p className="text-muted-foreground">
              Your request has been submitted successfully. We&apos;ll review your details and get back to you within 24 hours to confirm your booking.
            </p>
            <Button 
              onClick={() => setSubmitted(false)}
              variant="outline"
              className="mt-4"
            >
              Submit Another Request
            </Button>
          </div>
        </Card>

        <ContactInfo />
      </div>
    )
  }

  return (
    <div className="grid md:grid-cols-2 gap-8">
      {/* Contact Form */}
      <Card className="p-6 md:p-8 border-0 shadow-lg">
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-2">
            <Label htmlFor="name">Full Name *</Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => updateField("name", e.target.value)}
              placeholder="Your name"
              required
            />
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="phone">Phone *</Label>
              <Input
                id="phone"
                type="tel"
                value={formData.phone}
                onChange={(e) => updateField("phone", e.target.value)}
                placeholder="(407) 000-0000"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email *</Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => updateField("email", e.target.value)}
                placeholder="you@email.com"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="address">Service Address *</Label>
            <Input
              id="address"
              value={formData.address}
              onChange={(e) => updateField("address", e.target.value)}
              placeholder="123 Main St, North Port, FL"
              required
            />
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="date">Preferred Date</Label>
              <Input
                id="date"
                type="date"
                value={formData.preferredDate}
                onChange={(e) => updateField("preferredDate", e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="time">Preferred Time</Label>
              <Input
                id="time"
                type="time"
                value={formData.preferredTime}
                onChange={(e) => updateField("preferredTime", e.target.value)}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes">Additional Notes</Label>
            <Textarea
              id="notes"
              value={formData.notes}
              onChange={(e) => updateField("notes", e.target.value)}
              placeholder="Any special requests or details about your home..."
              rows={4}
            />
          </div>

          <Button 
            type="submit" 
            className="w-full bg-primary hover:bg-primary/90"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              "Submitting..."
            ) : (
              <>
                <Send className="w-4 h-4 mr-2" />
                Request Booking
              </>
            )}
          </Button>
        </form>
      </Card>

      <ContactInfo />
    </div>
  )
}

function ContactInfo() {
  return (
    <div className="space-y-6">
      {/* Quick contact cards */}
      <div className="grid gap-4">
        <Card className="p-4 border-0 shadow-md hover:shadow-lg transition-shadow">
          <a href="tel:7542936778" className="flex items-center gap-4">
            <div className="p-3 rounded-xl bg-primary/10 text-primary">
              <Phone className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Call us</p>
              <p className="font-medium text-foreground">(754) 293-6778</p>
            </div>
          </a>
        </Card>

        <Card className="p-4 border-0 shadow-md hover:shadow-lg transition-shadow">
          <a href="mailto:info@localgirlcleaning.com" className="flex items-center gap-4">
            <div className="p-3 rounded-xl bg-coral/20 text-coral">
              <Mail className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Email us</p>
              <p className="font-medium text-foreground">info@localgirlcleaning.com</p>
            </div>
          </a>
        </Card>

        <Card className="p-4 border-0 shadow-md">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-xl bg-muted text-muted-foreground">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Service area</p>
              <p className="font-medium text-foreground">2556 Sparkle Ln, North Port, FL 34286</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Business hours */}
      <Card className="p-6 border-0 shadow-lg bg-muted/50">
        <div className="flex items-start gap-4">
          <div className="p-3 rounded-xl bg-primary/10 text-primary">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-medium text-foreground mb-3">Business Hours</h4>
            <div className="space-y-1 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Monday - Friday</span>
                <span className="text-foreground">8:00 AM - 6:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Saturday</span>
                <span className="text-foreground">9:00 AM - 4:00 PM</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Sunday</span>
                <span className="text-foreground">Closed</span>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Call CTA */}
      <Button asChild size="lg" className="w-full bg-primary hover:bg-primary/90">
        <a href="tel:7542936778">
          <Phone className="w-4 h-4 mr-2" />
          Call (754) 293-6778
        </a>
      </Button>
    </div>
  )
}
