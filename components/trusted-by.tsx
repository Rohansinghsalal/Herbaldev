"use client"

const brands = ["Wellness Co", "Pure Beauty", "Natural Living", "Health First", "Organic Life", "Clean Beauty"]

export default function TrustedBy() {
  return (
    <section className="py-12 md:py-16 bg-background border-y border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-muted-foreground font-semibold mb-8">Trusted By Leading Brands</p>
        <div className="flex flex-wrap justify-center items-center gap-6 md:gap-12">
          {brands.map((brand) => (
            <div key={brand} className="text-muted-foreground font-medium hover:text-primary transition cursor-pointer">
              {brand}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
