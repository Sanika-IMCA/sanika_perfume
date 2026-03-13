"use client"

import Link from "next/link"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import { ArrowLeft, Trash2 } from "lucide-react"
import { useState } from "react"

const wishlistItems = [
  {
    id: 1,
    name: "Velvet Dreams",
    price: 210,
    image: "/luxury-perfume-bottle-midnight-blue.jpg",
  },
  {
    id: 2,
    name: "Forest Echo",
    price: 170,
    image: "/luxury-perfume-bottle-aqua-blue.jpg",
  },
]

export default function Wishlist() {
  const [items, setItems] = useState(wishlistItems)

  const removeItem = (id: number) => {
    setItems(items.filter((item) => item.id !== id))
  }

  return (
    <>
      <Navbar />
      <div className="pt-24 pb-20 px-4 sm:px-6 lg:px-8 bg-background">
        <div className="max-w-7xl mx-auto">
          <Link href="/profile" className="flex items-center gap-2 text-accent hover:opacity-80 mb-6 font-body text-sm">
            <ArrowLeft size={16} />
            Back to Profile
          </Link>

          <h1 className="font-display text-4xl font-bold text-foreground mb-8">My Wishlist</h1>

          {items.length === 0 ? (
            <div className="text-center py-12">
              <p className="font-body text-lg text-muted-foreground mb-6">Your wishlist is empty</p>
              <Link
                href="/shop"
                className="inline-block px-8 py-3 bg-accent text-accent-foreground rounded-lg hover:opacity-90 transition font-body"
              >
                Continue Shopping
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {items.map((item) => (
                <div key={item.id} className="group cursor-pointer">
                  <div className="relative overflow-hidden rounded-lg mb-4 bg-muted aspect-square">
                    <img
                      src={item.image || "/placeholder.svg"}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                    />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-foreground mb-1">{item.name}</h3>
                  <div className="flex justify-between items-center">
                    <span className="font-display text-lg font-semibold text-accent">${item.price}</span>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="p-2 text-destructive hover:bg-destructive/10 rounded transition"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      <Footer />
    </>
  )
}
