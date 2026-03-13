"use client"

import Link from "next/link"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import { ArrowLeft } from "lucide-react"

const orders = [
  {
    id: "LUM-001",
    date: "December 5, 2025",
    total: "$450.50",
    status: "Delivered",
    items: ["Midnight Elegance", "Rose Garden"],
  },
  {
    id: "LUM-002",
    date: "November 28, 2025",
    total: "$185.00",
    status: "In Transit",
    items: ["Ocean Breeze"],
  },
]

export default function Orders() {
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

          <div className="space-y-4">
            {orders.map((order) => (
              <div key={order.id} className="p-6 bg-card border border-border rounded-lg">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <p className="font-body text-sm text-muted-foreground">Order {order.id}</p>
                    <p className="font-display text-lg font-semibold text-foreground">{order.date}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-body text-sm text-muted-foreground">Total</p>
                    <p className="font-display text-lg font-semibold text-accent">{order.total}</p>
                  </div>
                </div>
                <div className="flex justify-between items-end">
                  <div>
                    <p className="font-body text-sm text-muted-foreground mb-2">Items</p>
                    <ul className="space-y-1">
                      {order.items.map((item, i) => (
                        <li key={i} className="font-body text-foreground">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="text-right">
                    <span
                      className={`px-4 py-2 rounded-lg font-body text-sm font-semibold ${
                        order.status === "Delivered"
                          ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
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
        </div>
      </div>
      <Footer />
    </>
  )
}
