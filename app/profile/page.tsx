"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"

import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import { LogOut, Edit2, Heart, ShoppingBag } from "lucide-react"

export default function Profile() {
  const router = useRouter()
  const [user, setUser] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [isEditing, setIsEditing] = useState(false)
  const [editData, setEditData] = useState({ name: "", email: "" })

  useEffect(() => {
    async function getUserData() {
      try {
        const res = await fetch('/api/auth/me')
        const data = await res.json()
        if (data.user) {
          setUser(data.user)
          setEditData({
            name: data.user.full_name || "",
            email: data.user.email || ""
          })
        }
      } catch (e) {}
      setLoading(false)
    }
    getUserData()
  }, [])

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' })
    router.push("/auth/login")
  }

  const handleSaveProfile = async () => {
    if (editData.name) {
      const res = await fetch('/api/auth/me', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ full_name: editData.name })
      })
      if (res.ok) {
        setUser({ ...user, full_name: editData.name })
        setIsEditing(false)
      }
    }
  }

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="pt-24 pb-20 px-4 min-h-screen flex items-center justify-center">
          <p className="font-body text-lg text-muted-foreground">Loading profile...</p>
        </div>
        <Footer />
      </>
    )
  }

  if (!user) {
    return (
      <>
        <Navbar />
        <div className="pt-24 pb-20 px-4 sm:px-6 lg:px-8 bg-background min-h-screen flex items-center justify-center">
          <div className="text-center">
            <p className="font-body text-lg text-muted-foreground mb-6">Please log in to view your profile</p>
            <Link
              href="/auth/login"
              className="inline-block px-8 py-3 bg-accent text-accent-foreground rounded-lg hover:opacity-90 transition font-body"
            >
              Sign In
            </Link>
          </div>
        </div>
        <Footer />
      </>
    )
  }

  return (
    <>
      <Navbar />
      <div className="pt-24 pb-20 px-4 sm:px-6 lg:px-8 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Sidebar */}
            <aside className="lg:col-span-1">
              <div className="sticky top-24 space-y-4">
                <Link
                  href="/profile"
                  className="block px-4 py-2 bg-accent text-accent-foreground rounded-lg font-body text-sm"
                >
                  Profile
                </Link>
                <Link
                  href="/profile/orders"
                  className="block px-4 py-2 text-foreground hover:bg-muted rounded-lg font-body text-sm transition"
                >
                  Orders
                </Link>
                <Link
                  href="/profile/wishlist"
                  className="block px-4 py-2 text-foreground hover:bg-muted rounded-lg font-body text-sm transition"
                >
                  Wishlist
                </Link>
                <Link
                  href="/profile/settings"
                  className="block px-4 py-2 text-foreground hover:bg-muted rounded-lg font-body text-sm transition"
                >
                  Settings
                </Link>
                <button
                  onClick={handleLogout}
                  className="w-full px-4 py-2 text-destructive hover:bg-destructive/10 rounded-lg font-body text-sm transition flex items-center gap-2"
                >
                  <LogOut size={16} />
                  Sign Out
                </button>
              </div>
            </aside>

            {/* Main Content */}
            <div className="lg:col-span-3 space-y-8">
              {/* Profile Card */}
              <div className="bg-card border border-border rounded-lg p-8">
                <div className="flex justify-between items-start mb-6">
                  <h2 className="font-display text-3xl font-bold text-foreground">My Profile</h2>
                  <button
                    onClick={() => setIsEditing(!isEditing)}
                    className="p-2 text-accent hover:bg-muted rounded-lg transition flex items-center gap-2 font-body text-sm"
                  >
                    <Edit2 size={18} />
                    {isEditing ? "Cancel" : "Edit"}
                  </button>
                </div>

                {isEditing ? (
                  <div className="space-y-4">
                    <div>
                      <label className="block font-body text-sm font-medium text-foreground mb-2">Full Name</label>
                      <input
                        type="text"
                        value={editData.name}
                        onChange={(e) => setEditData({ ...editData, name: e.target.value })}
                        className="w-full px-4 py-2 bg-input border border-border rounded-lg font-body text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                      />
                    </div>
                    <div>
                      <label className="block font-body text-sm font-medium text-foreground mb-2">Email</label>
                      <input
                        type="email"
                        value={editData.email}
                        onChange={(e) => setEditData({ ...editData, email: e.target.value })}
                        className="w-full px-4 py-2 bg-input border border-border rounded-lg font-body text-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                      />
                    </div>
                    <button
                      onClick={handleSaveProfile}
                      className="px-6 py-2 bg-accent text-accent-foreground rounded-lg hover:opacity-90 transition font-body text-sm font-semibold"
                    >
                      Save Changes
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div>
                      <p className="font-body text-sm text-muted-foreground">Name</p>
                      <p className="font-display text-lg font-semibold text-foreground">{user.full_name || "N/A"}</p>
                    </div>
                    <div>
                      <p className="font-body text-sm text-muted-foreground">Email</p>
                      <p className="font-display text-lg font-semibold text-foreground">{user.email}</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Quick Links */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                <Link
                  href="/profile/orders"
                  className="p-6 bg-card border border-border rounded-lg hover:border-accent transition flex flex-col items-center gap-3 text-center group"
                >
                  <ShoppingBag size={28} className="text-accent group-hover:scale-110 transition" />
                  <span className="font-display font-semibold text-foreground">Orders</span>
                  <span className="font-body text-xs text-muted-foreground">View purchase history</span>
                </Link>
                <Link
                  href="/profile/wishlist"
                  className="p-6 bg-card border border-border rounded-lg hover:border-accent transition flex flex-col items-center gap-3 text-center group"
                >
                  <Heart size={28} className="text-accent group-hover:scale-110 transition" />
                  <span className="font-display font-semibold text-foreground">Wishlist</span>
                  <span className="font-body text-xs text-muted-foreground">Saved items</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  )
}
