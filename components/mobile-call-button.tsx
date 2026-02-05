"use client"

import { Phone } from "lucide-react"

export function MobileCallButton() {
  return (
    <a
      href="tel:7542936778"
      className="fixed bottom-4 right-4 z-50 md:hidden flex items-center gap-2 px-4 py-3 rounded-full bg-primary text-primary-foreground shadow-lg hover:shadow-xl transition-all active:scale-95"
      aria-label="Call now"
    >
      <Phone className="w-5 h-5" />
      <span className="font-medium">Call Now</span>
    </a>
  )
}
