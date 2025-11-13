"use client"

import { ShoppingCart } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"

const products = [
  {
    id: 1,
    name: "Kumar Elaichi Ubian",
    subtitle: "Ananta Drench Velvet Facial Cleanser",
    price: "+299 - +685",
    image: "/hero-1.jpg",
  },
  {
    id: 2,
    name: "Desi Gulaab Clay Masque",
    subtitle: "Ananta Drench Velvet Facial Cleanser",
    price: "+249 - +1,090",
    image: "/hero-2.jpg",
  },
  {
    id: 3,
    name: "Kesara Quench Radiance Gel",
    subtitle: "Saffron & Aloe Vera",
    price: "+350 - +1,475",
    image: "/hero-3.jpg",
  },
  {
    id: 4,
    name: "Kesara Quench Radiance Gel",
    subtitle: "Saffron & Aloe Vera",
    price: "+249 - +1,285",
    image: "/placeholder.jpg",
  },
]

export default function BestSellers() {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Clean Best Sellers</h3>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Discover our most loved products trusted by thousands
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <div key={product.id} className="group rounded-lg overflow-hidden border border-transparent hover:border-primary transition-all duration-300 p-4">
              <div className="relative aspect-square w-full overflow-hidden rounded-md mb-4">
                <Image src={product.image} alt={product.name} layout="fill" objectFit="cover" className="group-hover:scale-105 transition-transform duration-300" />
              </div>
              
              <h4 className="font-semibold text-foreground mb-1 text-lg">{product.name}</h4>
              <p className="text-sm text-muted-foreground mb-2">{product.subtitle}</p>
              <p className="text-lg font-bold text-primary mb-4">{product.price}</p>
              <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                <ShoppingCart size={18} className="mr-2" />
                Add to Cart
              </Button>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button variant="outline" className="border-accent text-accent hover:bg-accent/10 bg-transparent">
            View All Products
          </Button>
        </div>
      </div>
    </section>
  )
}