"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { Slider } from "@/components/ui/slider"
import { 
  Sparkles, 
  Home, 
  Truck, 
  Building2, 
  RefreshCw,
  ChevronRight,
  ChevronLeft,
  Check
} from "lucide-react"
import { cn } from "@/lib/utils"

type ServiceType = "recurring" | "one-time" | "move" | "deep" | "post-construction"
type HomeSize = "studio" | "1br" | "2br" | "3br" | "4br+" | "sqft"
type Frequency = "weekly" | "biweekly" | "monthly" | "one-time"

interface PlanBuilderProps {
  onComplete?: (data: PlanData) => void
  compact?: boolean
}

export interface PlanData {
  serviceType: ServiceType | null
  homeSize: HomeSize | null
  sqft: number
  addons: string[]
  frequency: Frequency | null
  estimatedPrice: { min: number; max: number }
}

const serviceTypes = [
  { id: "recurring" as ServiceType, label: "Recurring Clean", icon: RefreshCw, description: "Regular maintenance cleaning" },
  { id: "one-time" as ServiceType, label: "One-Time Clean", icon: Sparkles, description: "Single deep refresh" },
  { id: "move" as ServiceType, label: "Move In/Out", icon: Truck, description: "Pre or post-move cleaning" },
  { id: "deep" as ServiceType, label: "Deep Clean", icon: Home, description: "Thorough top-to-bottom" },
  { id: "post-construction" as ServiceType, label: "Post-Construction", icon: Building2, description: "Dust & debris removal" },
]

const homeSizes = [
  { id: "studio" as HomeSize, label: "Studio", sqft: 500 },
  { id: "1br" as HomeSize, label: "1 Bedroom", sqft: 750 },
  { id: "2br" as HomeSize, label: "2 Bedrooms", sqft: 1100 },
  { id: "3br" as HomeSize, label: "3 Bedrooms", sqft: 1600 },
  { id: "4br+" as HomeSize, label: "4+ Bedrooms", sqft: 2200 },
]

const addons = [
  { id: "fridge", label: "Inside Fridge", price: 35 },
  { id: "oven", label: "Inside Oven", price: 35 },
  { id: "windows", label: "Interior Windows", price: 45 },
  { id: "laundry", label: "Laundry Service", price: 25 },
  { id: "cabinets", label: "Inside Cabinets", price: 40 },
  { id: "pet-hair", label: "Pet Hair Treatment", price: 25 },
]

const frequencies = [
  { id: "weekly" as Frequency, label: "Weekly", discount: 20 },
  { id: "biweekly" as Frequency, label: "Bi-Weekly", discount: 10 },
  { id: "monthly" as Frequency, label: "Monthly", discount: 5 },
  { id: "one-time" as Frequency, label: "One-Time", discount: 0 },
]

function calculatePrice(data: Partial<PlanData>): { min: number; max: number } {
  let baseMin = 120
  let baseMax = 180

  // Adjust for home size
  const sizeMultiplier: Record<HomeSize, number> = {
    studio: 0.7,
    "1br": 0.85,
    "2br": 1,
    "3br": 1.3,
    "4br+": 1.6,
    sqft: 1,
  }

  if (data.homeSize === "sqft" && data.sqft) {
    const multiplier = data.sqft / 1100
    baseMin *= multiplier
    baseMax *= multiplier
  } else if (data.homeSize) {
    baseMin *= sizeMultiplier[data.homeSize]
    baseMax *= sizeMultiplier[data.homeSize]
  }

  // Adjust for service type
  const serviceMultiplier: Record<ServiceType, number> = {
    recurring: 1,
    "one-time": 1.1,
    move: 1.4,
    deep: 1.5,
    "post-construction": 1.8,
  }

  if (data.serviceType) {
    baseMin *= serviceMultiplier[data.serviceType]
    baseMax *= serviceMultiplier[data.serviceType]
  }

  // Add addons
  const addonTotal = (data.addons || []).reduce((sum, addonId) => {
    const addon = addons.find((a) => a.id === addonId)
    return sum + (addon?.price || 0)
  }, 0)

  baseMin += addonTotal
  baseMax += addonTotal

  // Apply frequency discount
  const discount = frequencies.find((f) => f.id === data.frequency)?.discount || 0
  const discountMultiplier = 1 - discount / 100

  return {
    min: Math.round(baseMin * discountMultiplier),
    max: Math.round(baseMax * discountMultiplier),
  }
}

export function PlanBuilder({ onComplete, compact = false }: PlanBuilderProps) {
  const [step, setStep] = useState(1)
  const [data, setData] = useState<PlanData>({
    serviceType: null,
    homeSize: null,
    sqft: 1100,
    addons: [],
    frequency: null,
    estimatedPrice: { min: 0, max: 0 },
  })

  const updateData = (updates: Partial<PlanData>) => {
    const newData = { ...data, ...updates }
    newData.estimatedPrice = calculatePrice(newData)
    setData(newData)
  }

  const canProceed = () => {
    switch (step) {
      case 1:
        return data.serviceType !== null
      case 2:
        return data.homeSize !== null
      case 3:
        return true
      case 4:
        return data.frequency !== null
      default:
        return false
    }
  }

  const handleComplete = () => {
    if (onComplete) {
      onComplete(data)
    }
  }

  const steps = [
    { num: 1, label: "Service" },
    { num: 2, label: "Size" },
    { num: 3, label: "Add-ons" },
    { num: 4, label: "Frequency" },
  ]

  return (
    <Card className={cn(
      "border-0 shadow-xl bg-card/80 backdrop-blur-sm",
      compact ? "p-4" : "p-6 md:p-8"
    )}>
      <CardContent className="p-0">
        {/* Progress indicator */}
        <div className="flex items-center justify-between mb-6">
          {steps.map((s, i) => (
            <div key={s.num} className="flex items-center">
              <div className={cn(
                "flex items-center justify-center w-8 h-8 rounded-full text-sm font-medium transition-all duration-300",
                step >= s.num 
                  ? "bg-primary text-primary-foreground" 
                  : "bg-muted text-muted-foreground"
              )}>
                {step > s.num ? <Check className="w-4 h-4" /> : s.num}
              </div>
              <span className={cn(
                "ml-2 text-sm hidden sm:inline transition-colors",
                step >= s.num ? "text-foreground" : "text-muted-foreground"
              )}>
                {s.label}
              </span>
              {i < steps.length - 1 && (
                <div className={cn(
                  "w-8 md:w-12 h-0.5 mx-2 transition-colors",
                  step > s.num ? "bg-primary" : "bg-muted"
                )} />
              )}
            </div>
          ))}
        </div>

        {/* Step 1: Service Type */}
        {step === 1 && (
          <div className="space-y-4 animate-in fade-in duration-300">
            <h3 className="font-serif text-xl font-semibold text-foreground">What type of cleaning do you need?</h3>
            <div className="grid grid-cols-1 gap-3">
              {serviceTypes.map((service) => (
                <button
                  key={service.id}
                  onClick={() => updateData({ serviceType: service.id })}
                  className={cn(
                    "flex items-center gap-4 p-4 rounded-xl border-2 transition-all duration-200 text-left",
                    data.serviceType === service.id
                      ? "border-primary bg-accent"
                      : "border-border hover:border-primary/50 hover:bg-muted/50"
                  )}
                >
                  <div className={cn(
                    "p-2 rounded-lg",
                    data.serviceType === service.id ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                  )}>
                    <service.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{service.label}</p>
                    <p className="text-sm text-muted-foreground">{service.description}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 2: Home Size */}
        {step === 2 && (
          <div className="space-y-4 animate-in fade-in duration-300">
            <h3 className="font-serif text-xl font-semibold text-foreground">How big is your home?</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {homeSizes.map((size) => (
                <button
                  key={size.id}
                  onClick={() => updateData({ homeSize: size.id })}
                  className={cn(
                    "p-4 rounded-xl border-2 transition-all duration-200 text-center",
                    data.homeSize === size.id
                      ? "border-primary bg-accent"
                      : "border-border hover:border-primary/50 hover:bg-muted/50"
                  )}
                >
                  <p className="font-medium text-foreground">{size.label}</p>
                  <p className="text-sm text-muted-foreground">~{size.sqft} sqft</p>
                </button>
              ))}
            </div>
            
            <div className="pt-4 border-t border-border">
              <button
                onClick={() => updateData({ homeSize: "sqft" })}
                className={cn(
                  "w-full p-4 rounded-xl border-2 transition-all duration-200 text-left",
                  data.homeSize === "sqft"
                    ? "border-primary bg-accent"
                    : "border-border hover:border-primary/50"
                )}
              >
                <p className="font-medium text-foreground mb-3">Or enter square footage</p>
                {data.homeSize === "sqft" && (
                  <div className="space-y-2">
                    <Slider
                      value={[data.sqft]}
                      onValueChange={([value]) => updateData({ sqft: value })}
                      min={300}
                      max={4000}
                      step={50}
                      className="w-full"
                    />
                    <p className="text-center text-sm font-medium text-primary">{data.sqft} sqft</p>
                  </div>
                )}
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Add-ons */}
        {step === 3 && (
          <div className="space-y-4 animate-in fade-in duration-300">
            <h3 className="font-serif text-xl font-semibold text-foreground">Any extras you need?</h3>
            <p className="text-sm text-muted-foreground">Optional add-ons to customize your clean</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {addons.map((addon) => (
                <label
                  key={addon.id}
                  className={cn(
                    "flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all duration-200",
                    data.addons.includes(addon.id)
                      ? "border-primary bg-accent"
                      : "border-border hover:border-primary/50"
                  )}
                >
                  <Checkbox
                    checked={data.addons.includes(addon.id)}
                    onCheckedChange={(checked) => {
                      if (checked) {
                        updateData({ addons: [...data.addons, addon.id] })
                      } else {
                        updateData({ addons: data.addons.filter((id) => id !== addon.id) })
                      }
                    }}
                  />
                  <div className="flex-1">
                    <p className="font-medium text-foreground">{addon.label}</p>
                    <p className="text-sm text-muted-foreground">+${addon.price}</p>
                  </div>
                </label>
              ))}
            </div>
          </div>
        )}

        {/* Step 4: Frequency */}
        {step === 4 && (
          <div className="space-y-4 animate-in fade-in duration-300">
            <h3 className="font-serif text-xl font-semibold text-foreground">How often would you like service?</h3>
            <div className="grid grid-cols-2 gap-3">
              {frequencies.map((freq) => (
                <button
                  key={freq.id}
                  onClick={() => updateData({ frequency: freq.id })}
                  className={cn(
                    "p-4 rounded-xl border-2 transition-all duration-200 text-center",
                    data.frequency === freq.id
                      ? "border-primary bg-accent"
                      : "border-border hover:border-primary/50 hover:bg-muted/50"
                  )}
                >
                  <p className="font-medium text-foreground">{freq.label}</p>
                  {freq.discount > 0 && (
                    <Badge variant="secondary" className="mt-2 bg-coral-light text-foreground">
                      Save {freq.discount}%
                    </Badge>
                  )}
                </button>
              ))}
            </div>

            {/* Price estimate */}
            {data.frequency && (
              <div className="mt-6 p-4 rounded-xl bg-mint-light border border-primary/20">
                <p className="text-sm text-muted-foreground mb-1">Estimated price</p>
                <p className="text-2xl font-serif font-bold text-primary">
                  ${data.estimatedPrice.min} - ${data.estimatedPrice.max}
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  Final price depends on condition and specific requirements
                </p>
              </div>
            )}
          </div>
        )}

        {/* Navigation */}
        <div className="flex items-center justify-between mt-6 pt-4 border-t border-border">
          <Button
            variant="ghost"
            onClick={() => setStep(step - 1)}
            disabled={step === 1}
            className="gap-1"
          >
            <ChevronLeft className="w-4 h-4" />
            Back
          </Button>

          {step < 4 ? (
            <Button
              onClick={() => setStep(step + 1)}
              disabled={!canProceed()}
              className="gap-1 bg-primary hover:bg-primary/90"
            >
              Continue
              <ChevronRight className="w-4 h-4" />
            </Button>
          ) : (
            <Button
              onClick={handleComplete}
              disabled={!canProceed()}
              className="gap-1 bg-primary hover:bg-primary/90"
            >
              Request Confirmation
              <ChevronRight className="w-4 h-4" />
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
