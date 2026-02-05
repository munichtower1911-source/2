"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"

const rooms = [
  {
    id: "kitchen",
    name: "Kitchen",
    before: "Grease buildup, cluttered counters, dusty cabinets",
    after: "Sparkling surfaces, organized spaces, fresh atmosphere",
    beforeColor: "from-amber-100 to-amber-200",
    afterColor: "from-mint-light to-emerald-100",
  },
  {
    id: "bathroom",
    name: "Bathroom",
    before: "Soap scum, water stains, mildew concerns",
    after: "Sanitized surfaces, gleaming fixtures, spa-like feel",
    beforeColor: "from-slate-200 to-slate-300",
    afterColor: "from-cyan-50 to-mint-light",
  },
  {
    id: "living",
    name: "Living Room",
    before: "Dust accumulation, pet hair, cluttered surfaces",
    after: "Fresh air, clean fabrics, inviting atmosphere",
    beforeColor: "from-stone-200 to-stone-300",
    afterColor: "from-coral-light to-rose-100",
  },
]

export function BeforeAfter() {
  const [selectedRoom, setSelectedRoom] = useState(rooms[0])
  const [showAfter, setShowAfter] = useState(false)

  return (
    <div className="space-y-6">
      {/* Room selector tabs */}
      <div className="flex gap-2 justify-center">
        {rooms.map((room) => (
          <button
            key={room.id}
            onClick={() => {
              setSelectedRoom(room)
              setShowAfter(false)
            }}
            className={cn(
              "px-4 py-2 rounded-full text-sm font-medium transition-all duration-200",
              selectedRoom.id === room.id
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground hover:bg-muted/80"
            )}
          >
            {room.name}
          </button>
        ))}
      </div>

      {/* Before/After display */}
      <div className="relative">
        <div 
          className={cn(
            "aspect-[16/9] md:aspect-[21/9] rounded-2xl transition-all duration-500 overflow-hidden",
            "bg-gradient-to-br",
            showAfter ? selectedRoom.afterColor : selectedRoom.beforeColor
          )}
        >
          <div className="absolute inset-0 flex items-center justify-center p-8">
            <div className="text-center max-w-lg">
              <span className={cn(
                "inline-block px-3 py-1 rounded-full text-xs font-semibold mb-4",
                showAfter 
                  ? "bg-primary/20 text-primary" 
                  : "bg-foreground/10 text-foreground/70"
              )}>
                {showAfter ? "AFTER" : "BEFORE"}
              </span>
              <p className={cn(
                "text-lg md:text-xl font-medium transition-colors",
                showAfter ? "text-primary" : "text-foreground/70"
              )}>
                {showAfter ? selectedRoom.after : selectedRoom.before}
              </p>
            </div>
          </div>

          {/* Abstract visual elements */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {showAfter ? (
              <>
                <div className="absolute top-10 left-10 w-20 h-20 rounded-full bg-white/30 blur-xl animate-pulse" />
                <div className="absolute bottom-10 right-10 w-32 h-32 rounded-full bg-white/20 blur-2xl" />
                <div className="absolute top-1/2 left-1/4 w-4 h-4 rounded-full bg-white/50" />
                <div className="absolute top-1/3 right-1/3 w-3 h-3 rounded-full bg-white/40" />
              </>
            ) : (
              <>
                <div className="absolute top-10 left-10 w-20 h-20 rounded-full bg-foreground/5 blur-xl" />
                <div className="absolute bottom-10 right-10 w-32 h-32 rounded-full bg-foreground/10 blur-2xl" />
              </>
            )}
          </div>
        </div>

        {/* Toggle switch */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2">
          <button
            onClick={() => setShowAfter(!showAfter)}
            className={cn(
              "relative flex items-center w-36 h-10 rounded-full transition-colors",
              showAfter ? "bg-primary" : "bg-foreground/80"
            )}
          >
            <span className={cn(
              "absolute left-3 text-xs font-medium transition-opacity",
              showAfter ? "opacity-100 text-primary-foreground" : "opacity-50 text-white"
            )}>
              Before
            </span>
            <span className={cn(
              "absolute right-3 text-xs font-medium transition-opacity",
              showAfter ? "opacity-50 text-primary-foreground" : "opacity-100 text-white"
            )}>
              After
            </span>
            <div className={cn(
              "absolute w-8 h-8 rounded-full bg-white shadow-lg transition-transform duration-300",
              showAfter ? "translate-x-[6.5rem]" : "translate-x-1"
            )} />
          </button>
        </div>
      </div>
    </div>
  )
}
