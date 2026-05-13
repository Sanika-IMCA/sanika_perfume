"use client"

import { createContext, useContext, useState, useEffect } from "react"

interface Product {
  id: number
  name: string
  price: number
  image: string
  notes?: string
  category?: string
  rating?: number
  reviews?: number
}

interface WishlistContextType {
  wishlistItems: Product[]
  toggleWishlist: (product: Product) => void
  isInWishlist: (productId: number) => boolean
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined)

export function WishlistProvider({ children }: { children: React.ReactNode }) {
  const [wishlistItems, setWishlistItems] = useState<Product[]>([])
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
    const stored = localStorage.getItem("a24_wishlist")
    if (stored) {
      try {
        setWishlistItems(JSON.parse(stored))
      } catch (e) {}
    }
  }, [])

  useEffect(() => {
    if (isMounted) {
      localStorage.setItem("a24_wishlist", JSON.stringify(wishlistItems))
    }
  }, [wishlistItems, isMounted])

  const toggleWishlist = (product: Product) => {
    setWishlistItems((prev) => {
      const exists = prev.find((item) => item.id === product.id)
      if (exists) {
        return prev.filter((item) => item.id !== product.id)
      }
      return [...prev, product]
    })
  }

  const isInWishlist = (productId: number) => {
    return wishlistItems.some((item) => item.id === productId)
  }

  return (
    <WishlistContext.Provider value={{ wishlistItems, toggleWishlist, isInWishlist }}>
      {children}
    </WishlistContext.Provider>
  )
}

export function useWishlist() {
  const context = useContext(WishlistContext)
  if (context === undefined) {
    throw new Error("useWishlist must be used within a WishlistProvider")
  }
  return context
}
