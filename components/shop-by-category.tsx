"use client"

const categories = [
  { name: "Green Tea", icon: "🍃", count: 15 },
  { name: "Black Tea", icon: "☕", count: 12 },
  { name: "Herbal Tea", icon: "🌼", count: 20 },
  { name: "Oolong Tea", icon: "🍵", count: 8 },
  { name: "White Tea", icon: "🌸", count: 7 },
  { name: "Matcha", icon: "🌿", count: 5 },
]

export default function ShopByCategory() {
  return (
    <section className="py-10 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-12 text-center">Herbaldev Teas</h3>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((category) => (
            <div
              key={category.name}
              className="bg-card rounded-lg p-6 text-center hover:shadow-md hover:border-primary border border-border transition cursor-pointer"
            >
              <div className="text-4xl mb-3">{category.icon}</div>
              <h4 className="font-semibold text-foreground mb-1">{category.name}</h4>
              <p className="text-xs text-muted-foreground">{category.count} items</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
