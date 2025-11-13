"use client"

import { Facebook, Instagram, Twitter, Linkedin, Send } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

export default function Footer() {
  return (
    <footer className="bg-gray-100 text-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand and Newsletter */}
          <div className="md:col-span-2 lg:col-span-1 space-y-4">
            <h3 className="text-xl font-bold">Herbal Dev</h3>
            <p className="text-sm text-gray-600">Premium luxury skincare for clean beauty.</p>
            <div className="space-y-2">
              <h4 className="font-semibold">Subscribe to our newsletter</h4>
              <div className="flex w-full max-w-sm items-center space-x-2">
                <Input type="email" placeholder="Email" />
                <Button type="submit" size="icon">
                  <Send size={18} />
                </Button>
              </div>
            </div>
          </div>

          {/* Links */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:col-span-3 gap-8">
            <div className="space-y-4">
              <h4 className="font-semibold">Shop</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#" className="hover:text-primary transition">All Products</a></li>
                <li><a href="#" className="hover:text-primary transition">Best Sellers</a></li>
                <li><a href="#" className="hover:text-primary transition">New Arrivals</a></li>
                <li><a href="#" className="hover:text-primary transition">Gift Sets</a></li>
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="font-semibold">Company</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#" className="hover:text-primary transition">About Us</a></li>
                <li><a href="#" className="hover:text-primary transition">Blog</a></li>
                <li><a href="#" className="hover:text-primary transition">Contact</a></li>
                <li><a href="#" className="hover:text-primary transition">Careers</a></li>
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="font-semibold">Support</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li><a href="#" className="hover:text-primary transition">FAQ</a></li>
                <li><a href="#" className="hover:text-primary transition">Shipping Info</a></li>
                <li><a href="#" className="hover:text-primary transition">Returns</a></li>
                <li><a href="#" className="hover:text-primary transition">Track Order</a></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-200 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-600">
          <p>&copy; 2025 Herbal Dev. All rights reserved.</p>
          <div className="flex items-center gap-6 mt-4 md:mt-0">
            <div className="flex gap-4">
              <Facebook size={18} className="hover:text-primary transition cursor-pointer" />
              <Instagram size={18} className="hover:text-primary transition cursor-pointer" />
              <Twitter size={18} className="hover:text-primary transition cursor-pointer" />
              <Linkedin size={18} className="hover:text-primary transition cursor-pointer" />
            </div>
            <div className="flex gap-6">
              <a href="#" className="hover:text-primary transition">Privacy</a>
              <a href="#" className="hover:text-primary transition">Terms</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
