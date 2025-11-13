"use client"

const concerns = [
  "😴 Tired Skin",
  "🌡️ Dry Skin", 
  "✨ Dull Complexion",
  "🔴 Acne Prone",
  "😟 Sensitive Skin",
  "⏰ Aging Skin",
  "🌊 Oily Skin",
  "🎯 Uneven Tone",
  "💫 Dark Circles",
  "🍃 Combination Skin",
]

export default function ShopByConcerns() {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="text-center mb-12 md:mb-16">
          <h3 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
            Shop By Concerns
          </h3>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
            Find the perfect solutions tailored to your specific skin needs and concerns
          </p>
        </div>

        {/* Concerns Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
          {concerns.map((concern) => (
            <button
              key={concern}
              className="group bg-white border-2 border-gray-200 rounded-xl px-4 py-6 text-center font-semibold text-gray-800 hover:border-green-500 hover:bg-green-50 hover:text-green-700 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
            >
              <div className="flex flex-col items-center space-y-2">
                <span className="text-2xl">{concern.split(' ')[0]}</span>
                <span className="text-sm leading-tight">{concern.split(' ').slice(1).join(' ')}</span>
              </div>
            </button>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center mt-12 md:mt-16">
          <button className="bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-8 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl">
            Explore All Solutions
          </button>
        </div>
      </div>
    </section>
  )
}