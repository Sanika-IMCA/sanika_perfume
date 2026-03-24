"use client"

import Navbar from "@/components/navbar"
import Footer from "@/components/footer"

export default function About() {
    return (
        <>
            <Navbar />
            <div className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-background min-h-screen">
                <div className="max-w-4xl mx-auto text-center">
                    <h1 className="font-display text-5xl font-bold text-foreground mb-8">About Us</h1>
                    <div className="prose prose-lg mx-auto text-muted-foreground font-body space-y-6">
                        <p>
                            Welcome to <strong>A24 Perfumes</strong>. We believe that a fragrance is more than just a scent—it is an extension of your personality, an invisible accessory that leaves a lasting impression, and a memory waiting to be shared.
                        </p>
                        <p>
                            Founded with a deep passion for bringing premium, handcrafted aromas to discerning individuals, we carefully curate each unique bottle in our collection. From the deep, woody resonance of <strong>XM</strong> to the delicate floral elegance of <strong>RATI</strong>, and the captivating oriental spice of <strong>CR 7</strong>, every perfume tells a completely different story.
                        </p>
                        <p>
                            Our mission is to help you discover your perfect match—a signature scent that resonates directly with your soul and elevates your everyday presence. Explore our exclusive collection and let your beautiful journey into the world of luxury fragrances begin.
                        </p>
                    </div>
                </div>
            </div>
            <Footer />
        </>
    )
}
