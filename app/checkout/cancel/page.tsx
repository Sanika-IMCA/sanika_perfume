import Link from "next/link"
import { XCircle } from "lucide-react"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"

export default function CheckoutCancelPage() {
    return (
        <>
            <Navbar />
            <div className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-background flex flex-col justify-center items-center min-h-[70vh]">
                <XCircle className="text-destructive w-20 h-20 mb-6" />
                <h1 className="font-display text-4xl font-bold text-foreground mb-4 text-center">
                    Payment Canceled
                </h1>
                <p className="font-body text-muted-foreground text-center max-w-md mb-8">
                    You have canceled the checkout process. If you encountered any issues, please try again or contact support.
                </p>
                <div className="flex gap-4">
                    <Link
                        href="/cart"
                        className="px-8 py-3 bg-accent text-accent-foreground rounded-lg hover:opacity-90 transition font-body font-semibold"
                    >
                        Return to Cart
                    </Link>
                    <Link
                        href="/shop"
                        className="px-8 py-3 border border-primary text-primary rounded-lg hover:bg-primary/10 transition font-body font-semibold"
                    >
                        Continue Shopping
                    </Link>
                </div>
            </div>
            <Footer />
        </>
    )
}
