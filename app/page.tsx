"use client"
import Navbar from "@/components/navbar"
import Hero from "@/components/hero"
import ProductCatalog from "@/components/product-catalog"
import AIChat from "@/components/ai-chat"
import Community from "@/components/community-preview"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <ProductCatalog />
      <AIChat />
      <Community />
      <Footer />
    </div>
  )
}
