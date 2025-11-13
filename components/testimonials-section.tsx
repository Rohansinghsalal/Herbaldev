"use client"

const testimonials = [
  {
    name: "Sarah Johnson",
    text: "These products changed my skin completely. I can see real results within weeks!",
    rating: 5,
    image: "👩",
  },
  {
    name: "Emily Chen",
    text: "Love the natural ingredients. My sensitive skin finally found products that work!",
    rating: 5,
    image: "👩‍🦰",
  },
  {
    name: "Jessica Williams",
    text: "Best skincare investment I made. Highly recommend to everyone.",
    rating: 5,
    image: "👩‍🦱",
  },
  {
    name: "Michael Brown",
    text: "Surprised how effective these are. Quality over quantity, definitely.",
    rating: 5,
    image: "👨",
  },
]

export default function TestimonialsSection() {
  return (
    <section className="py-16 md:py-24 bg-light-beige">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-center">What Our Customers Say</h3>
        <p className="text-muted-foreground text-center mb-12">
          Join thousands of satisfied customers who've transformed their skincare routine
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((testimonial) => (
            <div key={testimonial.name} className="bg-card rounded-lg p-6 space-y-4">
              <div className="flex items-center gap-2">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <span key={i} className="text-accent">
                    ★
                  </span>
                ))}
              </div>
              <p className="text-foreground leading-relaxed">{testimonial.text}</p>
              <div className="flex items-center gap-3 pt-4 border-t border-border">
                <span className="text-3xl">{testimonial.image}</span>
                <div>
                  <p className="font-semibold text-foreground text-sm">{testimonial.name}</p>
                  <p className="text-xs text-muted-foreground">Verified Customer</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
