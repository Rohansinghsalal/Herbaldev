"use client"

import { Facebook, Instagram, Twitter, Linkedin } from "lucide-react"

export default function SocialSidebar() {
  return (
    <div className="fixed left-4 top-1/2 -translate-y-1/2 z-50 hidden md:flex flex-col gap-4">
      <a href="#" className="p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition">
        <Linkedin size={20} className="text-gray-600" />
      </a>
      <a href="#" className="p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition">
        <Facebook size={20} className="text-gray-600" />
      </a>
      <a href="#" className="p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition">
        <Twitter size={20} className="text-gray-600" />
      </a>
      <a href="#" className="p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition">
        <Instagram size={20} className="text-gray-600" />
      </a>
    </div>
  )
}
