"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { MapPin, Search, Check, Info } from "lucide-react"
import { cn } from "@/lib/utils"

const serviceAreas = [
  "North Port",
  "Port Charlotte",
  "Englewood",
  "Venice",
  "Nokomis",
  "Osprey",
  "Sarasota",
  "Punta Gorda",
  "Rotonda West",
  "Murdock",
]

export function ServiceAreaSection() {
  const [address, setAddress] = useState("")
  const [checked, setChecked] = useState(false)
  const [inArea, setInArea] = useState(false)

  const handleCheck = () => {
    // Mock check - in reality this would validate against service areas
    const lowercaseAddress = address.toLowerCase()
    const isInArea = serviceAreas.some(area => 
      lowercaseAddress.includes(area.toLowerCase())
    )
    setInArea(isInArea || address.length > 5)
    setChecked(true)
  }

  return (
    <div className="grid md:grid-cols-2 gap-8 items-center">
      {/* Map-style visual */}
      <Card className="aspect-[4/3] border-0 shadow-lg overflow-hidden bg-gradient-to-br from-mint-light via-card to-coral-light relative">
        <div className="absolute inset-0 p-8 flex flex-col justify-between">
          {/* Abstract map elements */}
          <div className="space-y-2">
            <div className="h-1 w-3/4 bg-primary/20 rounded-full" />
            <div className="h-1 w-1/2 bg-primary/10 rounded-full ml-8" />
            <div className="h-1 w-2/3 bg-coral/30 rounded-full ml-4" />
          </div>

          {/* Location marker */}
          <div className="flex items-center justify-center flex-1">
            <div className="relative">
              <div className="absolute -inset-8 rounded-full bg-primary/10 animate-ping" style={{ animationDuration: '3s' }} />
              <div className="absolute -inset-4 rounded-full bg-primary/20" />
              <div className="relative p-4 rounded-full bg-primary text-primary-foreground shadow-lg">
                <MapPin className="w-8 h-8" />
              </div>
            </div>
          </div>

          {/* Area label */}
          <div className="text-center">
            <p className="text-sm text-muted-foreground">Proudly serving</p>
            <p className="font-serif text-xl font-semibold text-foreground">Sarasota County & Surrounding Areas</p>
          </div>
        </div>
      </Card>

      {/* Content */}
      <div className="space-y-6">
        <div>
          <h3 className="font-serif text-2xl font-semibold text-foreground mb-2">Our Service Area</h3>
          <p className="text-muted-foreground">
            Based in North Port, FL, we proudly serve homes and businesses throughout Sarasota County and the surrounding communities.
          </p>
        </div>

        {/* Area chips */}
        <div className="flex flex-wrap gap-2">
          {serviceAreas.map((area) => (
            <Badge 
              key={area} 
              variant="secondary" 
              className={cn(
                "bg-muted hover:bg-muted/80",
                area === "North Port" && "bg-primary/10 text-primary"
              )}
            >
              {area}
            </Badge>
          ))}
        </div>

        {/* Address check */}
        <Card className="p-4 border-0 shadow-md bg-muted/50">
          <p className="text-sm font-medium text-foreground mb-3">Check if we service your area</p>
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                value={address}
                onChange={(e) => {
                  setAddress(e.target.value)
                  setChecked(false)
                }}
                placeholder="Enter your address or city"
                className="pl-9"
              />
            </div>
            <Button 
              onClick={handleCheck}
              disabled={!address}
              className="bg-primary hover:bg-primary/90"
            >
              Check
            </Button>
          </div>
          
          {checked && (
            <div className={cn(
              "mt-3 p-3 rounded-lg flex items-start gap-2",
              inArea ? "bg-mint-light" : "bg-coral-light"
            )}>
              {inArea ? (
                <>
                  <Check className="w-5 h-5 text-primary flex-shrink-0" />
                  <div>
                    <p className="font-medium text-foreground">Great news! We service your area.</p>
                    <p className="text-sm text-muted-foreground">Book your cleaning today.</p>
                  </div>
                </>
              ) : (
                <>
                  <Info className="w-5 h-5 text-coral flex-shrink-0" />
                  <div>
                    <p className="font-medium text-foreground">We may still be able to help!</p>
                    <p className="text-sm text-muted-foreground">Contact us to discuss service options for your area.</p>
                  </div>
                </>
              )}
            </div>
          )}
        </Card>
      </div>
    </div>
  )
}
