"use client"

import { useState } from "react"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import { Filter, Grid3x3, List } from "lucide-react"
import { useCart } from "@/components/cart-provider"

interface Product {
  id: number
  name: string
  price: number
  image: string
  notes: string
  category: string
  rating: number
  reviews: number
}

const allProducts: Product[] = [
  {
    id: 1,
    name: "Midnight Elegance",
    price: 185,
    image: "/luxury-perfume-bottle-midnight-blue.jpg",
    notes: "Vanilla, Musk, Sandalwood",
    category: "Oriental",
    rating: 4.8,
    reviews: 124,
  },
  {
    id: 2,
    name: "Rose Garden",
    price: 165,
    image: "/luxury-perfume-bottle-rose-gold.jpg",
    notes: "Rose, Peony, Amber",
    category: "Floral",
    rating: 4.9,
    reviews: 156,
  },
  {
    id: 3,
    name: "Ocean Breeze",
    price: 175,
    image: "/luxury-perfume-bottle-aqua-blue.jpg",
    notes: "Citrus, Aquatic, Cedar",
    category: "Fresh",
    rating: 4.7,
    reviews: 98,
  },
  {
    id: 4,
    name: "Golden Hour",
    price: 195,
    image: "/luxury-perfume-bottle-golden-yellow.jpg",
    notes: "Bergamot, Jasmine, Vetiver",
    category: "Citrus",
    rating: 4.9,
    reviews: 142,
  },
  {
    id: 5,
    name: "Velvet Dreams",
    price: 210,
    image: "/luxury-perfume-bottle-midnight-blue.jpg",
    notes: "Oud, Rose, Musk",
    category: "Oriental",
    rating: 5.0,
    reviews: 89,
  },
  {
    id: 6,
    name: "Citrus Sunrise",
    price: 155,
    image: "/luxury-perfume-bottle-golden-yellow.jpg",
    notes: "Lemon, Neroli, Geranium",
    category: "Citrus",
    rating: 4.6,
    reviews: 67,
  },
  {
    id: 7,
    name: "Forest Echo",
    price: 170,
    image: "/luxury-perfume-bottle-aqua-blue.jpg",
    notes: "Cedarwood, Fir, Moss",
    category: "Woody",
    rating: 4.8,
    reviews: 112,
  },
  {
    id: 8,
    name: "Orchid Paradise",
    price: 180,
    image: "/luxury-perfume-bottle-rose-gold.jpg",
    notes: "Orchid, Ylang Ylang, Coconut",
    category: "Floral",
    rating: 4.7,
    reviews: 135,
  },
]

export default function Shop() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [sortBy, setSortBy] = useState("featured")
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")

  const categories = ["Floral", "Oriental", "Fresh", "Citrus", "Woody"]

  let filtered = selectedCategory ? allProducts.filter((p) => p.category === selectedCategory) : allProducts

  if (sortBy === "price-low") {
    filtered = [...filtered].sort((a, b) => a.price - b.price)
  } else if (sortBy === "price-high") {
    filtered = [...filtered].sort((a, b) => b.price - a.price)
  } else if (sortBy === "rating") {
    filtered = [...filtered].sort((a, b) => b.rating - a.rating)
  }

  return (
    <>
      <Navbar />
      <div className="pt-24 pb-20 px-4 sm:px-6 lg:px-8 bg-background">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-12">
            <h1 className="font-display text-5xl font-bold text-foreground mb-2">Fragrance Collection</h1>
            <p className="font-body text-muted-foreground">Explore our curated selection of luxury perfumes</p>
          </div>

          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar */}
            <aside className="lg:w-64 flex-shrink-0">
              <div className="sticky top-24 space-y-8">
                {/* Categories */}
                <div>
                  <h3 className="font-display text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                    <Filter size={18} /> Categories
                  </h3>
                  <div className="space-y-2">
                    <button
                      onClick={() => setSelectedCategory(null)}
                      className={`w-full text-left px-4 py-2 rounded font-body text-sm transition ${selectedCategory === null
                          ? "bg-accent text-accent-foreground"
                          : "text-foreground hover:bg-muted"
                        }`}
                    >
                      All Fragrances
                    </button>
                    {categories.map((cat) => (
                      <button
                        key={cat}
                        onClick={() => setSelectedCategory(cat)}
                        className={`w-full text-left px-4 py-2 rounded font-body text-sm transition ${selectedCategory === cat
                            ? "bg-accent text-accent-foreground"
                            : "text-foreground hover:bg-muted"
                          }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Price Range */}
                <div>
                  <h3 className="font-display text-lg font-semibold text-foreground mb-4">Price Range</h3>
                  <div className="space-y-2 font-body text-sm">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="radio" name="price" className="w-4 h-4" />
                      <span>Under ₹150</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="radio" name="price" className="w-4 h-4" />
                      <span>₹150 - ₹200</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="radio" name="price" className="w-4 h-4" />
                      <span>Above ₹200</span>
                    </label>
                  </div>
                </div>
              </div>
            </aside>

            {/* Main Content */}
            <div className="flex-1">
              {/* Toolbar */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8 pb-6 border-b border-border">
                <p className="font-body text-sm text-muted-foreground">{filtered.length} products found</p>
                <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="px-4 py-2 bg-input border border-border rounded font-body text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-accent"
                  >
                    <option value="featured">Featured</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="rating">Top Rated</option>
                  </select>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setViewMode("grid")}
                      className={`p-2 rounded transition ${viewMode === "grid" ? "bg-accent text-accent-foreground" : "text-foreground hover:bg-muted"
                        }`}
                    >
                      <Grid3x3 size={18} />
                    </button>
                    <button
                      onClick={() => setViewMode("list")}
                      className={`p-2 rounded transition ${viewMode === "list" ? "bg-accent text-accent-foreground" : "text-foreground hover:bg-muted"
                        }`}
                    >
                      <List size={18} />
                    </button>
                  </div>
                </div>
              </div>

              {/* Products */}
              {viewMode === "grid" ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {filtered.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              ) : (
                <div className="space-y-4">
                  {filtered.map((product) => (
                    <ProductListItem key={product.id} product={product} />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  )
}

function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart()

  return (
    <div className="group cursor-pointer">
      <div className="relative overflow-hidden rounded-lg mb-4 bg-muted aspect-square">
        <img
          src={product.image || "/placeholder.svg"}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
        />
        <div className="absolute top-2 right-2 bg-accent text-accent-foreground px-3 py-1 rounded-full text-xs font-body font-semibold">
          {product.category}
        </div>
      </div>
      <h3 className="font-display text-lg font-semibold text-foreground mb-1">{product.name}</h3>
      <p className="font-body text-sm text-muted-foreground mb-2">{product.notes}</p>
      <div className="flex items-center gap-1 mb-3">
        <div className="flex">
          {[...Array(5)].map((_, i) => (
            <span key={i} className={`text-sm ${i < Math.floor(product.rating) ? "text-accent" : "text-muted"}`}>
              ★
            </span>
          ))}
        </div>
        <span className="font-body text-xs text-muted-foreground">({product.reviews})</span>
      </div>
      <div className="flex justify-between items-center">
        <span className="font-display text-lg font-semibold text-accent">₹{product.price}</span>
        <button
          onClick={() => addToCart(product)}
          className="px-4 py-2 bg-primary text-primary-foreground rounded hover:opacity-90 transition text-sm font-body"
        >
          Add to Cart
        </button>
      </div>
    </div>
  )
}

function ProductListItem({ product }: { product: Product }) {
  const { addToCart } = useCart()

  return (
    <div className="flex gap-6 p-4 border border-border rounded-lg hover:bg-muted/50 transition">
      <div className="w-32 h-32 flex-shrink-0 rounded-lg overflow-hidden bg-muted">
        <img src={product.image || "/placeholder.svg"} alt={product.name} className="w-full h-full object-cover" />
      </div>
      <div className="flex-1">
        <h3 className="font-display text-lg font-semibold text-foreground mb-1">{product.name}</h3>
        <p className="font-body text-sm text-muted-foreground mb-2">{product.notes}</p>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <span key={i} className={`text-sm ${i < Math.floor(product.rating) ? "text-accent" : "text-muted"}`}>
                  ★
                </span>
              ))}
            </div>
            <span className="font-body text-xs text-muted-foreground">({product.reviews})</span>
          </div>
          <span className="font-display font-semibold text-accent text-lg">₹{product.price}</span>
          <button
            onClick={() => addToCart(product)}
            className="ml-auto px-4 py-2 bg-primary text-primary-foreground rounded hover:opacity-90 transition text-sm font-body"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  )
}
