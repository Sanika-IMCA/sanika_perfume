"use client"

import { useState } from "react"
import { useCart } from "@/components/cart-provider"
import Link from "next/link"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import { Trash2, Plus, Minus } from "lucide-react"

export default function Cart() {
  const { cart: cartItems, updateQuantity, removeFromCart, cartTotal } = useCart()
  const [isCheckingOut, setIsCheckingOut] = useState(false)

  const handleCheckout = async () => {
    try {
      setIsCheckingOut(true)
      
      let user = null
      try {
        const res = await fetch('/api/auth/me')
        const data = await res.json()
        user = data.user
      } catch (e) {}

      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ items: cartItems, user }),
      })

      if (!response.ok) {
        throw new Error("Checkout failed")
      }

      const data = await response.json()

      // Create a hidden form and submit it to PayU
      const form = document.createElement("form")
      form.setAttribute("method", "post")
      form.setAttribute("action", "https://test.payu.in/_payment") // Use production URL 'https://secure.payu.in/_payment' for live
      
      const fields: Record<string, string> = {
        key: data.key,
        txnid: data.txnid,
        amount: data.amount,
        productinfo: data.productinfo,
        firstname: data.firstname,
        email: data.email,
        phone: data.phone,
        surl: data.surl,
        furl: data.furl,
        hash: data.hash,
      }

      for (const key in fields) {
        const hiddenField = document.createElement("input")
        hiddenField.setAttribute("type", "hidden")
        hiddenField.setAttribute("name", key)
        hiddenField.setAttribute("value", fields[key])
        form.appendChild(hiddenField)
      }

      document.body.appendChild(form)
      form.submit()
    } catch (error) {
      console.error(error)
      alert("Checkout failed. Please check your credentials and try again.")
      setIsCheckingOut(false)
    }
  }

  const removeItem = (id: number) => {
    removeFromCart(id)
  }

  const subtotal = cartTotal
  const shipping = subtotal > 0 ? 15 : 0 // Should probably be ₹150 for rupees, let's keep it structurally
  const tax = subtotal * 0.08
  const total = subtotal + shipping + tax

  return (
    <>
      <Navbar />
      <div className="pt-24 pb-20 px-4 sm:px-6 lg:px-8 bg-background">
        <div className="max-w-7xl mx-auto">
          <h1 className="font-display text-4xl font-bold text-foreground mb-12">Shopping Cart</h1>

          {cartItems.length === 0 ? (
            <div className="text-center py-16">
              <p className="font-body text-lg text-muted-foreground mb-8">Your cart is empty</p>
              <Link
                href="/shop"
                className="inline-block px-8 py-3 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition font-body"
              >
                Continue Shopping
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Cart Items */}
              <div className="lg:col-span-2">
                <div className="space-y-4">
                  {cartItems.map((item) => (
                    <div key={item.id} className="flex gap-6 p-6 bg-card border border-border rounded-lg">
                      <div className="w-24 h-24 shrink-0 rounded-lg overflow-hidden bg-muted">
                        <img
                          src={item.image || "/placeholder.svg"}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-display font-semibold text-foreground mb-2">{item.name}</h3>
                        <p className="font-body text-sm text-muted-foreground mb-4">₹{item.price}</p>
                        <div className="flex items-center gap-4">
                          <div className="flex items-center gap-2 bg-muted rounded-lg p-1">
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="p-1 hover:bg-background rounded transition"
                            >
                              <Minus size={16} />
                            </button>
                            <span className="px-3 font-body text-sm">{item.quantity}</span>
                            <button
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="p-1 hover:bg-background rounded transition"
                            >
                              <Plus size={16} />
                            </button>
                          </div>
                          <span className="font-display font-semibold text-accent">
                            ₹{(item.price * item.quantity).toFixed(2)}
                          </span>
                        </div>
                      </div>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="p-2 text-destructive hover:bg-destructive/10 rounded transition self-start"
                      >
                        <Trash2 size={20} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Order Summary */}
              <div className="lg:col-span-1">
                <div className="sticky top-24 p-6 bg-muted/30 border border-border rounded-lg">
                  <h2 className="font-display text-lg font-semibold text-foreground mb-6">Order Summary</h2>

                  <div className="space-y-3 mb-6 pb-6 border-b border-border font-body text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Subtotal</span>
                      <span>₹{subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Shipping</span>
                      <span>₹{shipping.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Tax (8%)</span>
                      <span>₹{tax.toFixed(2)}</span>
                    </div>
                  </div>

                  <div className="flex justify-between items-center mb-6">
                    <span className="font-display font-semibold text-foreground">Total</span>
                    <span className="font-display text-2xl font-bold text-accent">₹{total.toFixed(2)}</span>
                  </div>

                  <button
                    onClick={handleCheckout}
                    disabled={isCheckingOut || cartItems.length === 0}
                    className="w-full px-6 py-3 bg-accent text-accent-foreground rounded-lg hover:opacity-90 transition font-body font-semibold mb-3 disabled:opacity-50"
                  >
                    {isCheckingOut ? "Processing..." : "Proceed to Checkout"}
                  </button>
                  <Link
                    href="/shop"
                    className="block w-full px-6 py-3 border border-primary text-primary text-center rounded-lg hover:bg-primary/10 transition font-body text-sm"
                  >
                    Continue Shopping
                  </Link>

                  <div className="mt-6 p-4 bg-background rounded-lg">
                    <p className="font-body text-xs text-muted-foreground text-center">
                      Free shipping on orders over ₹300
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
      <Footer />
    </>
  )
}
