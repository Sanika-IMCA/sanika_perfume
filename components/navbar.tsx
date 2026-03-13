"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Menu, X, ShoppingCart, Search, User } from "lucide-react"
import { useCart } from "@/components/cart-provider"
import { createClient } from "@/lib/supabase/client"

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [user, setUser] = useState<any>(null)
  const { cartCount } = useCart()

  useEffect(() => {
    const supabase = createClient()
    async function checkUser() {
      const { data: { user } } = await supabase.auth.getUser()
      setUser(user)
    }
    checkUser()

    // Optionally set up a listener for auth state changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      setUser(session?.user || null)
    })

    return () => subscription.unsubscribe()
  }, [])

  return (
    <nav className="fixed top-0 w-full bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 z-50 border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <span className="font-display text-2xl font-bold text-foreground">Lumière</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <Link href="/shop" className="text-sm font-body text-foreground hover:text-accent transition">
              Shop
            </Link>
            <Link href="/community" className="text-sm font-body text-foreground hover:text-accent transition">
              Community
            </Link>
            <Link href="/about" className="text-sm font-body text-foreground hover:text-accent transition">
              About
            </Link>
            <Link href="/contact" className="text-sm font-body text-foreground hover:text-accent transition">
              Contact
            </Link>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-4">
            <button className="text-foreground hover:text-accent transition hidden sm:block">
              <Search size={20} />
            </button>
            <Link href="/cart" className="text-foreground hover:text-accent transition relative">
              <ShoppingCart size={20} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-accent text-accent-foreground text-[10px] font-bold rounded-full h-4 w-4 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>

            {user ? (
              <Link href="/profile" className="text-foreground hover:text-accent transition hidden sm:flex items-center gap-2">
                <User size={20} />
                <span className="text-sm font-body">Profile</span>
              </Link>
            ) : (
              <Link href="/auth/login" className="text-foreground hover:text-accent transition hidden sm:block text-sm font-body">
                Sign In
              </Link>
            )}

            <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-foreground ml-2">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <Link href="/shop" className="block px-4 py-2 text-sm hover:bg-muted rounded">
              Shop
            </Link>
            <Link href="/community" className="block px-4 py-2 text-sm hover:bg-muted rounded">
              Community
            </Link>
            <Link href="/about" className="block px-4 py-2 text-sm hover:bg-muted rounded">
              About
            </Link>
            <Link href="/contact" className="block px-4 py-2 text-sm hover:bg-muted rounded">
              Contact
            </Link>
            <Link href="/cart" className="block px-4 py-2 text-sm hover:bg-muted rounded">
              Cart
            </Link>
            <div className="border-t border-border my-2 pt-2">
              {user ? (
                <Link href="/profile" className="block px-4 py-2 text-sm hover:bg-muted rounded text-accent">
                  My Profile
                </Link>
              ) : (
                <Link href="/auth/login" className="block px-4 py-2 text-sm hover:bg-muted rounded text-accent">
                  Sign In
                </Link>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
