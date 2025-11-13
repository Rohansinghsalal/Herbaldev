"use client"

import { Button } from "@/components/ui/button"
import useEmblaCarousel from "embla-carousel-react"
import Autoplay from "embla-carousel-autoplay"
import Image from "next/image"

const images = ["/hero-1.jpg", "/hero-2.jpg", "/hero-3.jpg"]

export default function HeroSection() {
  const [emblaRef] = useEmblaCarousel({ loop: true }, [Autoplay()])

  return (
    <section className="relative h-screen">
      <div className="absolute inset-0 overflow-hidden" ref={emblaRef}>
        <div className="flex h-full">
          {images.map((src, index) => (
            <div className="relative flex-[0_0_100%] h-full" key={index}>
              <Image src={src} alt={`Background image ${index + 1}`} layout="fill" objectFit="cover" className="z-0" />
              <div className="absolute inset-0 bg-black/50 z-10" />
            </div>
          ))}
        </div>
      </div>
      <div className="relative z-20 flex flex-col items-center justify-center h-full text-center text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-6">
            <h2 className="text-4xl md:text-6xl font-bold leading-tight">
              <span className="text-primary">THE HERBAL</span> PROMISE
            </h2>
            <p className="text-lg md:text-xl text-white/80 leading-relaxed max-w-2xl mx-auto">
              Experience the power of nature with our carefully curated collection of luxury herbal skincare products.
            </p>
            <div className="flex gap-4 justify-center">
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90">Shop Now</Button>
              <Button variant="outline" className="border-primary text-primary bg-transparent hover:bg-primary hover:text-primary-foreground">
                Learn More
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
