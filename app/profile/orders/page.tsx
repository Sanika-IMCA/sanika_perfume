"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import { ArrowLeft } from "lucide-react"

export default function Orders() {
  const [orders, setOrders] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchOrders() {
      try {
        const userRes = await fetch('/api/auth/me')
        if (userRes.ok) {
          const { user } = await userRes.json()
          if (user?.email) {
            const ordersRes = await fetch(`/api/orders?email=${user.email}`)
            if (ordersRes.ok) {
              const data = await ordersRes.json()
              setOrders(data)
            }
          }
        }
      } catch (e) {
        console.error("Failed to fetch orders", e)
      } finally {
        setLoading(false)
      }
    }
    fetchOrders()
  }, [])

  return (
    <>
      <Navbar />
      <div className="pt-24 pb-20 px-4 sm:px-6 lg:px-8 bg-background">
        <div className="max-w-7xl mx-auto">
          <Link href="/profile" className="flex items-center gap-2 text-accent hover:opacity-80 mb-6 font-body text-sm">
            <ArrowLeft size={16} />
            Back to Profile
          </Link>

          <h1 className="font-display text-4xl font-bold text-foreground mb-8">Order History</h1>

          {loading ? (
            <div className="text-center py-12 text-muted-foreground font-body">Loading orders...</div>
          ) : orders.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground font-body">You haven't placed any orders yet.</div>
          ) : (
            <div className="space-y-4">
              {orders.map((order) => (
                <div key={order._id} className="p-6 bg-card border border-border rounded-lg">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <p className="font-body text-sm text-muted-foreground">Order {order.txnid}</p>
                      <p className="font-display text-lg font-semibold text-foreground">{new Date(order.createdAt).toLocaleDateString()}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-body text-sm text-muted-foreground">Total</p>
                      <p className="font-display text-lg font-semibold text-accent">₹{order.amount}</p>
                    </div>
                  </div>
                  <div className="flex justify-between items-end">
                    <div>
                      <p className="font-body text-sm text-muted-foreground mb-2">Items</p>
                      <ul className="space-y-1">
                        {order.items.map((item: any, i: number) => (
                          <li key={i} className="font-body text-foreground">
                            {item.quantity}x {item.name}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="text-right">
                      <span
                        className={`px-4 py-2 rounded-lg font-body text-sm font-semibold ${
                          order.status === "COMPLETED"
                            ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                            : order.status === "PENDING"
                            ? "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200"
                            : "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200"
                        }`}
                      >
                        {order.status}
                      </span>
                    </div>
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
