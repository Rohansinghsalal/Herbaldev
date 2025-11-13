"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"

const faqs = [
  {
    question: "Are all your products vegan?",
    answer:
      "Most of our products are vegan. Please check individual product pages for specific information about each item.",
  },
  {
    question: "What is your return policy?",
    answer:
      "We offer a 30-day money-back guarantee for all products. If you're not satisfied, we'll refund your purchase.",
  },
  {
    question: "Do you ship internationally?",
    answer: "Yes, we ship to most countries worldwide. Shipping costs and delivery times vary by location.",
  },
  {
    question: "Are the ingredients organic?",
    answer: "All our key ingredients are sourced from certified organic suppliers to ensure the highest quality.",
  },
]

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section className="py-16 md:py-24 bg-light-beige">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-center">FAQs On Skincare Products</h3>
        <p className="text-muted-foreground text-center mb-12">
          Have questions? We've got answers about our products and services.
        </p>

        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-card rounded-lg border border-border overflow-hidden">
              <button
                onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
                className="w-full px-6 py-4 flex items-center justify-between hover:bg-muted/50 transition"
              >
                <span className="text-left font-semibold text-foreground">{faq.question}</span>
                <ChevronDown
                  size={20}
                  className={`text-primary transition-transform ${openIndex === index ? "rotate-180" : ""}`}
                />
              </button>
              {openIndex === index && (
                <div className="px-6 py-4 border-t border-border bg-muted/20">
                  <p className="text-muted-foreground">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
