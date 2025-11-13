"use client"

import { Button } from "@/components/ui/button"

const giftSets = [
  { name: "Glow Starter Set", price: "$129", icon: "💝" },
  { name: "Spa Retreat Kit", price: "$189", icon: "🎁" },
  { name: "Deluxe Bundle", price: "$249", icon: "✨" },
  { name: "Essentials Pack", price: "$99", icon: "🌸" },
]

export default function GiftingCollection() {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-12 text-center">Gifting Collection</h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {giftSets.map((set) => (
            <div key={set.name} className="bg-card rounded-lg p-6 text-center hover:shadow-lg transition">
              <div className="text-6xl mb-4">{set.icon}</div>
              <h4 className="font-semibold text-foreground mb-2">{set.name}</h4>
              <p className="text-lg font-bold text-accent mb-4">{set.price}</p>
              <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">Add to Cart</Button>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button variant="outline" className="border-accent text-accent hover:bg-accent/10 bg-transparent">
            Explore All Gifts
          </Button>
        </div>
      </div>
    </section>
  )
}
