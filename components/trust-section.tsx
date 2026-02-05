"use client"

import { useEffect, useState, useRef } from "react"
import { Card } from "@/components/ui/card"
import { 
  Sparkles, 
  Leaf, 
  Clock, 
  Heart, 
  MessageCircle,
  Check
} from "lucide-react"
import { cn } from "@/lib/utils"

const checklistItems = [
  {
    icon: Sparkles,
    title: "Premium Supplies",
    description: "We bring our own professional-grade cleaning products",
  },
  {
    icon: Leaf,
    title: "Eco-Friendly Options",
    description: "Green cleaning solutions available upon request",
  },
  {
    icon: Clock,
    title: "Punctual & Reliable",
    description: "We arrive on time, every time, no exceptions",
  },
  {
    icon: Heart,
    title: "Respectful Team",
    description: "Trained professionals who treat your home with care",
  },
  {
    icon: MessageCircle,
    title: "Clear Communication",
    description: "Updates before, during, and after every visit",
  },
]

export function TrustSection() {
  const [visibleItems, setVisibleItems] = useState<number[]>([])
  const sectionRef = useRef<HTMLDivElement>(null)
  const hasAnimated = useRef(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated.current) {
            hasAnimated.current = true
            checklistItems.forEach((_, index) => {
              setTimeout(() => {
                setVisibleItems((prev) => [...prev, index])
              }, index * 200)
            })
          }
        })
      },
      { threshold: 0.2 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <div ref={sectionRef} className="grid md:grid-cols-2 gap-8 items-start">
      {/* Checklist */}
      <div className="space-y-4">
        {checklistItems.map((item, index) => (
          <div
            key={item.title}
            className={cn(
              "flex items-start gap-4 p-4 rounded-xl transition-all duration-500",
              visibleItems.includes(index)
                ? "opacity-100 translate-x-0 bg-muted/50"
                : "opacity-0 -translate-x-4"
            )}
          >
            <div className={cn(
              "flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-300",
              visibleItems.includes(index) ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
            )}>
              {visibleItems.includes(index) ? (
                <Check className="w-5 h-5" />
              ) : (
                <item.icon className="w-5 h-5" />
              )}
            </div>
            <div>
              <h4 className="font-medium text-foreground">{item.title}</h4>
              <p className="text-sm text-muted-foreground">{item.description}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Our Promise Card */}
      <Card className="p-8 border-0 shadow-xl bg-gradient-to-br from-mint-light to-card">
        <div className="space-y-6">
          <div className="inline-flex p-3 rounded-xl bg-primary/10">
            <Heart className="w-6 h-6 text-primary" />
          </div>
          <h3 className="font-serif text-2xl font-semibold text-foreground">Our Promise to You</h3>
          <div className="space-y-4 text-muted-foreground">
            <p>
              We understand that inviting someone into your home requires trust. That&apos;s why we&apos;re committed to exceeding your expectations every single time.
            </p>
            <p>
              If you&apos;re ever not completely satisfied with our service, let us know within 24 hours and we&apos;ll make it right, no questions asked.
            </p>
          </div>
          <div className="pt-4 border-t border-border">
            <p className="text-sm text-muted-foreground">
              <span className="font-medium text-foreground">100% Satisfaction Guarantee</span>
              <br />
              Your happiness is our priority.
            </p>
          </div>
        </div>
      </Card>
    </div>
  )
}
