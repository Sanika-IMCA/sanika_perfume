"use client"

import { useCart } from "@/components/cart-provider"

const products = [
  {
    id: 5,
    name: "XM",
    price: 350,
    image: "/xm.jpg",
    notes: "Lemon, Lavender, Tobacco",
  },
  {
    id: 6,
    name: "RATI",
    price: 399,
    image: "/rati.jpg",
    notes: "Peach, Rose, Sandalwood",
  },
  {
    id: 7,
    name: "CR 7",
    price: 450,
    image: "/cr7.jpg",
    notes: "Lavender, Cinnamon, Vanilla",
  },
]

export default function ProductCatalog() {
  const { addToCart } = useCart()

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl font-bold text-foreground mb-4">Our Collection</h2>
          <p className="font-body text-muted-foreground">Curated fragrances for every mood and occasion</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <div key={product.id} className="group cursor-pointer">
              <div className="relative overflow-hidden rounded-lg mb-4 bg-muted aspect-square">
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                />
              </div>
              <h3 className="font-display text-lg font-semibold text-foreground mb-1">{product.name}</h3>
              <p className="font-body text-sm text-muted-foreground mb-2">{product.notes}</p>
              <div className="flex justify-between items-center">
                <span className="font-display text-lg font-semibold text-accent">₹{product.price}</span>
                <button
                  onClick={() => addToCart(product)}
                  className="px-4 py-2 bg-primary text-primary-foreground rounded hover:opacity-90 transition text-sm"
                >
                  Add to cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
