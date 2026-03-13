"use client"

import { useEffect } from "react"
import Link from "next/link"
import { CheckCircle } from "lucide-react"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import { useCart } from "@/components/cart-provider"

export default function CheckoutSuccessPage() {
    const { cart, removeFromCart } = useCart()

    useEffect(() => {
        // Clear the cart upon successful checkout
        cart.forEach((item) => {
            removeFromCart(item.id)
        })
    }, [cart, removeFromCart])

    return (
        <>
            <Navbar />
            <div className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-background flex flex-col justify-center items-center min-h-[70vh]">
                <CheckCircle className="text-secondary w-20 h-20 mb-6" />
                <h1 className="font-display text-4xl font-bold text-foreground mb-4 text-center">
                    Payment Successful!
                </h1>
                <p className="font-body text-muted-foreground text-center max-w-md mb-8">
                    Thank you for your purchase. Your order has been placed and will be processed shortly. We'll send you an email confirmation with the details.
                </p>
                <Link
                    href="/shop"
                    className="px-8 py-3 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition font-body font-semibold"
                >
                    Continue Shopping
                </Link>
            </div>
            <Footer />
        </>
    )
}
