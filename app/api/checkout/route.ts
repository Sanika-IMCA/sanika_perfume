import { NextResponse } from "next/server"
import { stripe } from "@/lib/stripe"

export async function POST(req: Request) {
    try {
        const { items } = await req.json()

        if (!items || items.length === 0) {
            return new NextResponse("Products not found", { status: 400 })
        }

        const line_items = items.map((item: any) => {
            return {
                price_data: {
                    currency: "inr",
                    product_data: {
                        name: item.name,
                        images: item.image ? [new URL(item.image, process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000").toString()] : [],
                    },
                    unit_amount: item.price * 100, // Stripe expects amounts in the smallest currency unit (paise for INR)
                },
                quantity: item.quantity,
            }
        })

        const session = await stripe.checkout.sessions.create({
            payment_method_types: ["card"],
            line_items,
            mode: "payment",
            success_url: `${process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
            cancel_url: `${process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"}/checkout/cancel`,
        })

        return NextResponse.json({ url: session.url })

    } catch (error: any) {
        console.error("[CHECKOUT_ERROR] Fully Caught Error:", {
            message: error?.message,
            type: error?.type,
            name: error?.name,
            stack: error?.stack,
        })
        return new NextResponse(`Internal Error: ${error?.message || "Unknown"}`, { status: 500 })
    }
}
