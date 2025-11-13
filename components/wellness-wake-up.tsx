"use client"

import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"

export default function WellnessWakeUp() {
  const benefits = ["Organic & Natural Ingredients", "Dermatologist Tested", "Cruelty-Free Certified", "Vegan Formula"]

  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left: Image/Visual */}
          <div className="bg-light-beige rounded-lg p-8 flex items-center justify-center min-h-80">
            <div className="text-center">
              <div className="text-7xl mb-4">🌅</div>
              <p className="text-lg font-semibold text-foreground">Wellness Wake-Up</p>
              <p className="text-sm text-muted-foreground mt-2">Your daily skincare ritual</p>
            </div>
          </div>

          {/* Right: Content */}
          <div className="space-y-6">
            <h3 className="text-3xl md:text-4xl font-bold text-foreground">Start Your Day Right</h3>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Discover our carefully selected morning skincare essentials designed to prepare your skin for the day
              ahead with nourishment and protection.
            </p>

            <div className="space-y-3">
              {benefits.map((benefit) => (
                <div key={benefit} className="flex items-center gap-3">
                  <div className="bg-primary rounded-full p-1">
                    <Check size={20} className="text-primary-foreground" />
                  </div>
                  <span className="text-foreground font-medium">{benefit}</span>
                </div>
              ))}
            </div>

            <Button className="bg-primary text-primary-foreground hover:bg-primary/90 px-8">
              Shop Morning Routine
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
