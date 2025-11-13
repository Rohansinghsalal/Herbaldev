"use client"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { X, Play, Pause, Volume2, VolumeX } from "lucide-react"

export default function JourneySection() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const [isPlaying, setIsPlaying] = useState(true)
  const [isMuted, setIsMuted] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause()
      } else {
        videoRef.current.play()
      }
      setIsPlaying(!isPlaying)
    }
  }

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted
      setIsMuted(!isMuted)
    }
  }

  const journeyInfo = [
    {
      title: "Ancient Herbal Wisdom",
      description: "For centuries, our ancestors used natural herbs for skincare and wellness. We continue this legacy with modern scientific validation."
    },
    {
      title: "Pure Ingredients",
      description: "Every product is crafted with 100% natural ingredients sourced from organic farms and sustainable harvests."
    },
    {
      title: "Modern Innovation",
      description: "Combining traditional knowledge with cutting-edge technology to deliver effective, safe skincare solutions."
    },
    {
      title: "Sustainable Practices",
      description: "We are committed to eco-friendly packaging, ethical sourcing, and cruelty-free testing methods."
    }
  ]

  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Video Background */}
      <div 
        className="relative w-full h-full"
        onMouseEnter={() => setIsSidebarOpen(true)}
        onMouseLeave={() => setIsSidebarOpen(false)}
      >
        {/* Video Player */}
        <video
          ref={videoRef}
          autoPlay
          muted={isMuted}
          loop
          className="w-full h-full object-cover"
          poster="/api/placeholder/1920/1080"
        >
          <source src="/videos/herbal-journey.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        {/* Video Controls */}
        <div className="absolute bottom-6 left-6 flex items-center gap-3 bg-black/50 rounded-lg p-3 backdrop-blur-sm">
          <Button
            variant="ghost"
            size="icon"
            onClick={togglePlay}
            className="text-white hover:bg-white/20"
          >
            {isPlaying ? <Pause size={20} /> : <Play size={20} />}
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleMute}
            className="text-white hover:bg-white/20"
          >
            {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
          </Button>
          <div className="text-white text-sm font-medium">
            The Herbal Journey
          </div>
        </div>

        {/* Overlay Gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/30 to-transparent" />

        {/* Sidebar Information Panel */}
        <div className={`
          absolute right-0 top-0 h-full bg-white/95 backdrop-blur-md transition-all duration-500 ease-in-out
          ${isSidebarOpen ? 'w-1/2 translate-x-0' : 'w-0 translate-x-full'}
          overflow-hidden
        `}>
          <div className="p-8 h-full overflow-y-auto">
            {/* Close Button */}
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsSidebarOpen(false)}
              className="absolute top-4 right-4 z-10"
            >
              <X size={20} />
            </Button>

            {/* Content */}
            <div className="space-y-8">
              <div className="text-center mb-8">
                <h3 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">The Herbal Journey</h3>
                <p className="text-lg text-gray-600 leading-relaxed">
                  From ancient herbal wisdom to modern skincare innovation, we bring you the best of both worlds.
                </p>
              </div>

              {/* Journey Steps */}
              <div className="space-y-6">
                {journeyInfo.map((item, index) => (
                  <div key={index} className="group">
                    <div className="flex items-start gap-4 p-4 rounded-lg hover:bg-gray-50 transition-colors">
                      <div className="flex-shrink-0 w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold">
                        {index + 1}
                      </div>
                      <div>
                        <h4 className="text-xl font-semibold text-gray-800 mb-2">{item.title}</h4>
                        <p className="text-gray-600 leading-relaxed">{item.description}</p>
                      </div>
                    </div>
                    {index < journeyInfo.length - 1 && (
                      <div className="flex justify-center">
                        <div className="w-0.5 h-6 bg-gray-200 ml-4" />
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* CTA Button */}
              <div className="text-center pt-6">
                <Button className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-3 text-lg">
                  Discover Our Story
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Hover Prompt */}
        {!isSidebarOpen && (
          <div className="absolute right-8 top-1/2 transform -translate-y-1/2 bg-white/90 backdrop-blur-sm rounded-lg p-4 animate-pulse">
            <div className="text-sm text-gray-600 font-medium whitespace-nowrap">
              ← Hover to explore
            </div>
          </div>
        )}
      </div>
    </section>
  )
}