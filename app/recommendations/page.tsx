"use client"

import { useState } from "react"
import Link from "next/link"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import { Sparkles, Heart } from "lucide-react"

interface Recommendation {
  id: number
  name: string
  price: number
  image: string
  notes: string
  reason: string
  category: string
}

export default function Recommendations() {
  const [userRecommendations, setUserRecommendations] = useState<Recommendation[]>([
    {
      id: 1,
      name: "Midnight Elegance",
      price: 185,
      image: "/luxury-perfume-bottle-midnight-blue.jpg",
      notes: "Vanilla, Musk, Sandalwood",
      reason: "Based on your viewing history of oriental fragrances",
      category: "Oriental",
    },
    {
      id: 2,
      name: "Rose Garden",
      price: 165,
      image: "/luxury-perfume-bottle-rose-gold.jpg",
      notes: "Rose, Peony, Amber",
      reason: "Similar customers loved this after viewing Midnight Elegance",
      category: "Floral",
    },
    {
      id: 3,
      name: "Golden Hour",
      price: 195,
      image: "/luxury-perfume-bottle-golden-yellow.jpg",
      notes: "Bergamot, Jasmine, Vetiver",
      reason: "Trending this season among premium fragrance lovers",
      category: "Citrus",
    },
  ])

  const [favorited, setFavorited] = useState<number[]>([])

  const toggleFavorite = (id: number) => {
    setFavorited((prev) => (prev.includes(id) ? prev.filter((fav) => fav !== id) : [...prev, id]))
  }

  return (
    <>
      <Navbar />
      <div className="pt-24 pb-20 px-4 sm:px-6 lg:px-8 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-2">
              <Sparkles size={28} className="text-accent" />
              <h1 className="font-display text-4xl font-bold text-foreground">Recommended For You</h1>
            </div>
            <p className="font-body text-muted-foreground">
              Personalized suggestions based on your preferences and browsing history
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {userRecommendations.map((rec) => (
              <div key={rec.id} className="group">
                <div className="relative overflow-hidden rounded-lg mb-4 bg-muted aspect-square">
                  <img
                    src={rec.image || "/placeholder.svg"}
                    alt={rec.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                  />
                  <div className="absolute top-2 right-2 bg-accent text-accent-foreground px-3 py-1 rounded-full text-xs font-body font-semibold">
                    {rec.category}
                  </div>
                  <button
                    onClick={() => toggleFavorite(rec.id)}
                    className={`absolute bottom-3 right-3 p-2 rounded-full transition ${
                      favorited.includes(rec.id)
                        ? "bg-destructive text-destructive-foreground"
                        : "bg-white/80 text-foreground hover:bg-white"
                    }`}
                  >
                    <Heart size={18} fill={favorited.includes(rec.id) ? "currentColor" : "none"} />
                  </button>
                </div>
                <h3 className="font-display text-lg font-semibold text-foreground mb-1">{rec.name}</h3>
                <p className="font-body text-sm text-muted-foreground mb-2">{rec.notes}</p>
                <p className="font-body text-xs text-accent mb-4">{rec.reason}</p>
                <div className="flex justify-between items-center">
                  <span className="font-display text-lg font-semibold text-accent">${rec.price}</span>
                  <button className="px-4 py-2 bg-primary text-primary-foreground rounded hover:opacity-90 transition text-sm font-body">
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 p-8 bg-muted/30 border border-border rounded-lg text-center">
            <p className="font-body text-muted-foreground mb-4">
              Not finding what you're looking for? Take our fragrance quiz for personalized suggestions.
            </p>
            <Link
              href="/quiz"
              className="inline-block px-8 py-3 bg-accent text-accent-foreground rounded-lg hover:opacity-90 transition font-body"
            >
              Take the Fragrance Quiz
            </Link>
          </div>
        </div>
      </div>
      <Footer />
    </>
  )
}
