"use client"

import { Button } from "@/components/ui/button"

const blogPosts = [
  {
    title: "5 Essential Steps for Your Skincare Routine",
    excerpt: "Learn the fundamental steps every skincare routine should include for optimal results.",
    date: "Nov 13, 2025",
    icon: "📚",
  },
  {
    title: "How to Choose Products for Your Skin Type",
    excerpt: "A comprehensive guide to understanding your skin type and selecting the right products.",
    date: "Nov 10, 2025",
    icon: "🔍",
  },
]

export default function BlogSection() {
  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-12 text-center">Blog Posts</h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {blogPosts.map((post) => (
            <div key={post.title} className="bg-card rounded-lg p-8 hover:shadow-lg transition">
              <div className="text-4xl mb-4">{post.icon}</div>
              <p className="text-xs text-muted-foreground mb-3">{post.date}</p>
              <h4 className="text-xl font-bold text-foreground mb-3">{post.title}</h4>
              <p className="text-muted-foreground mb-6">{post.excerpt}</p>
              <button className="text-primary font-semibold hover:text-primary/80 transition">Read More →</button>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button variant="outline" className="border-accent text-accent hover:bg-accent/10 bg-transparent">
            View All Articles
          </Button>
        </div>
      </div>
    </section>
  )
}
