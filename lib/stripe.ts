import Stripe from "stripe"

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || "", {
    apiVersion: "2024-12-18.acacia", // specify the API version you want to use
    appInfo: {
        name: "Luxury Perfumes Replica",
        version: "0.1.0",
    },
})
