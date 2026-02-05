"use client"

import { useState, type FormEvent } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { MobileCallButton } from "@/components/mobile-call-button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Toaster } from "@/components/ui/toaster"
import { useToast } from "@/hooks/use-toast"
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock,
  Send,
  CheckCircle,
  Calendar,
  MessageSquare,
  Sparkles
} from "lucide-react"
import { cn } from "@/lib/utils"

const businessHours = [
  { day: "Monday - Friday", hours: "8:00 AM - 6:00 PM" },
  { day: "Saturday", hours: "9:00 AM - 4:00 PM" },
  { day: "Sunday", hours: "Closed" },
]

const timeline = [
  {
    step: 1,
    title: "Submit Request",
    description: "Fill out the form with your details and preferences",
    icon: Send,
  },
  {
    step: 2,
    title: "We Review",
    description: "Our team reviews your request within 24 hours",
    icon: MessageSquare,
  },
  {
    step: 3,
    title: "Confirmation",
    description: "We confirm your booking and send a reminder",
    icon: Calendar,
  },
]

export default function ContactPage() {
  const { toast } = useToast()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    serviceType: "",
    preferredDate: "",
    preferredTime: "",
    notes: "",
  })

  const [errors, setErrors] = useState<Record<string, string>>({})

  const validateForm = () => {
    const newErrors: Record<string, string> = {}
    
    if (!formData.name.trim()) newErrors.name = "Name is required"
    if (!formData.phone.trim()) newErrors.phone = "Phone is required"
    if (!formData.email.trim()) {
      newErrors.email = "Email is required"
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email"
    }
    if (!formData.address.trim()) newErrors.address = "Address is required"

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    
    if (!validateForm()) {
      toast({
        title: "Please check your form",
        description: "Some required fields are missing or invalid.",
        variant: "destructive",
      })
      return
    }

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
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: "" }))
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="pt-28 md:pt-36 pb-16 md:pb-24">
        {/* Hero */}
        <section className="px-4 sm:px-6 lg:px-8 mb-12">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl font-semibold text-foreground mb-4 text-balance">
              Book Your Cleaning
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Ready for a sparkling clean home? Fill out the form below and we&apos;ll get back to you within 24 hours.
            </p>
          </div>
        </section>

        {/* Main content */}
        <section className="px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            {submitted ? (
              /* Success state */
              <div className="max-w-2xl mx-auto">
                <Card className="p-8 md:p-12 border-0 shadow-xl bg-mint-light text-center">
                  <div className="inline-flex p-4 rounded-full bg-primary/20 mb-6">
                    <CheckCircle className="w-12 h-12 text-primary" />
                  </div>
                  <h2 className="font-serif text-2xl md:text-3xl font-semibold text-foreground mb-4">
                    Thank You!
                  </h2>
                  <p className="text-muted-foreground mb-6">
                    Your booking request has been submitted successfully. We&apos;ll review your details and get back to you within 24 hours to confirm your appointment.
                  </p>
                  <div className="space-y-3">
                    <p className="text-sm text-muted-foreground">
                      Need immediate assistance? Give us a call:
                    </p>
                    <Button asChild size="lg" className="bg-primary hover:bg-primary/90">
                      <a href="tel:7542936778">
                        <Phone className="w-4 h-4 mr-2" />
                        (754) 293-6778
                      </a>
                    </Button>
                  </div>
                  <Button 
                    variant="link" 
                    onClick={() => {
                      setSubmitted(false)
                      setFormData({
                        name: "",
                        phone: "",
                        email: "",
                        address: "",
                        serviceType: "",
                        preferredDate: "",
                        preferredTime: "",
                        notes: "",
                      })
                    }}
                    className="mt-6"
                  >
                    Submit another request
                  </Button>
                </Card>
              </div>
            ) : (
              <div className="grid lg:grid-cols-3 gap-8">
                {/* Form */}
                <div className="lg:col-span-2">
                  <Card className="p-6 md:p-8 border-0 shadow-lg">
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="name">Full Name *</Label>
                          <Input
                            id="name"
                            value={formData.name}
                            onChange={(e) => updateField("name", e.target.value)}
                            placeholder="Your name"
                            className={errors.name ? "border-destructive" : ""}
                          />
                          {errors.name && (
                            <p className="text-xs text-destructive">{errors.name}</p>
                          )}
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="phone">Phone *</Label>
                          <Input
                            id="phone"
                            type="tel"
                            value={formData.phone}
                            onChange={(e) => updateField("phone", e.target.value)}
                            placeholder="(407) 000-0000"
                            className={errors.phone ? "border-destructive" : ""}
                          />
                          {errors.phone && (
                            <p className="text-xs text-destructive">{errors.phone}</p>
                          )}
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="email">Email *</Label>
                        <Input
                          id="email"
                          type="email"
                          value={formData.email}
                          onChange={(e) => updateField("email", e.target.value)}
                          placeholder="you@email.com"
                          className={errors.email ? "border-destructive" : ""}
                        />
                        {errors.email && (
                          <p className="text-xs text-destructive">{errors.email}</p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="address">Service Address *</Label>
                        <Input
                          id="address"
                          value={formData.address}
                          onChange={(e) => updateField("address", e.target.value)}
                          placeholder="123 Main St, North Port, FL 34286"
                          className={errors.address ? "border-destructive" : ""}
                        />
                        {errors.address && (
                          <p className="text-xs text-destructive">{errors.address}</p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="serviceType">Service Type</Label>
                        <select
                          id="serviceType"
                          value={formData.serviceType}
                          onChange={(e) => updateField("serviceType", e.target.value)}
                          className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                        >
                          <option value="">Select a service (optional)</option>
                          <option value="recurring">Recurring Clean</option>
                          <option value="deep">Deep Clean</option>
                          <option value="move">Move In/Out</option>
                          <option value="post-construction">Post-Construction</option>
                          <option value="airbnb">Airbnb Turnover</option>
                          <option value="office">Office/Commercial</option>
                          <option value="other">Other / Not Sure</option>
                        </select>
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
                          <select
                            id="time"
                            value={formData.preferredTime}
                            onChange={(e) => updateField("preferredTime", e.target.value)}
                            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                          >
                            <option value="">Select a time</option>
                            <option value="morning">Morning (8am - 12pm)</option>
                            <option value="afternoon">Afternoon (12pm - 4pm)</option>
                            <option value="evening">Late Afternoon (4pm - 6pm)</option>
                            <option value="flexible">Flexible</option>
                          </select>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="notes">Additional Notes</Label>
                        <Textarea
                          id="notes"
                          value={formData.notes}
                          onChange={(e) => updateField("notes", e.target.value)}
                          placeholder="Tell us about your home, any special requests, pets, access instructions, or questions..."
                          rows={4}
                        />
                      </div>

                      <Button 
                        type="submit" 
                        size="lg"
                        className="w-full bg-primary hover:bg-primary/90"
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? (
                          <span className="flex items-center gap-2">
                            <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            Submitting...
                          </span>
                        ) : (
                          <>
                            <Send className="w-4 h-4 mr-2" />
                            Request Booking
                          </>
                        )}
                      </Button>
                    </form>
                  </Card>
                </div>

                {/* Sidebar */}
                <div className="space-y-6">
                  {/* Contact cards */}
                  <Card className="p-5 border-0 shadow-lg hover:shadow-xl transition-shadow">
                    <a href="tel:7542936778" className="flex items-center gap-4">
                      <div className="p-3 rounded-xl bg-primary/10 text-primary">
                        <Phone className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Call us</p>
                        <p className="font-semibold text-foreground">(754) 293-6778</p>
                      </div>
                    </a>
                  </Card>

                  <Card className="p-5 border-0 shadow-lg hover:shadow-xl transition-shadow">
                    <a href="mailto:info@localgirlcleaning.com" className="flex items-center gap-4">
                      <div className="p-3 rounded-xl bg-coral/20 text-coral">
                        <Mail className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Email us</p>
                        <p className="font-semibold text-foreground">info@localgirlcleaning.com</p>
                      </div>
                    </a>
                  </Card>

                  <Card className="p-5 border-0 shadow-lg">
                    <div className="flex items-center gap-4">
                      <div className="p-3 rounded-xl bg-muted text-muted-foreground">
                        <MapPin className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Service area</p>
                        <p className="font-semibold text-foreground">2556 Sparkle Ln, North Port, FL 34286</p>
                      </div>
                    </div>
                  </Card>

                  {/* Business hours */}
                  <Card className="p-5 border-0 shadow-lg">
                    <div className="flex items-start gap-4">
                      <div className="p-3 rounded-xl bg-mint-light text-primary">
                        <Clock className="w-5 h-5" />
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold text-foreground mb-3">Business Hours</p>
                        <div className="space-y-2">
                          {businessHours.map((item) => (
                            <div key={item.day} className="flex justify-between text-sm">
                              <span className="text-muted-foreground">{item.day}</span>
                              <span className="text-foreground">{item.hours}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </Card>

                  {/* What happens next */}
                  <Card className="p-5 border-0 shadow-lg bg-muted/30">
                    <div className="flex items-center gap-2 mb-4">
                      <Sparkles className="w-5 h-5 text-primary" />
                      <p className="font-semibold text-foreground">What happens next?</p>
                    </div>
                    <div className="space-y-4">
                      {timeline.map((item, index) => (
                        <div key={item.step} className="flex gap-3">
                          <div className="flex flex-col items-center">
                            <div className={cn(
                              "w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium",
                              "bg-primary/10 text-primary"
                            )}>
                              {item.step}
                            </div>
                            {index < timeline.length - 1 && (
                              <div className="w-0.5 h-full bg-border mt-2" />
                            )}
                          </div>
                          <div className="pb-4">
                            <p className="font-medium text-foreground text-sm">{item.title}</p>
                            <p className="text-xs text-muted-foreground">{item.description}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </Card>
                </div>
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
      <MobileCallButton />
      <Toaster />
    </div>
  )
}
