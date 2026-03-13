"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import { Send, Loader } from "lucide-react"

interface Message {
  id: string
  role: "user" | "assistant"
  content: string
  timestamp: Date
}

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content:
        "Welcome to Lumière! I'm your personal fragrance consultant. I can help you find the perfect scent, answer questions about our collections, and provide fragrance recommendations. What can I help you with today?",
      timestamp: new Date(),
    },
  ])
  const [input, setInput] = useState("")
  const [loading, setLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const generateAIResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase()

    // Knowledge base for fragrance recommendations
    if (lowerMessage.includes("recommendation") || lowerMessage.includes("suggest") || lowerMessage.includes("which")) {
      if (lowerMessage.includes("floral") || lowerMessage.includes("rose")) {
        return "I'd recommend our 'Rose Garden' fragrance - it features beautiful rose and peony notes with a warm amber base. It's perfect for romantic occasions and has received outstanding reviews from our customers!"
      }
      if (lowerMessage.includes("fresh") || lowerMessage.includes("citrus")) {
        return "For fresh scents, try our 'Ocean Breeze' - a beautiful blend of citrus, aquatic, and cedar notes. It's perfect for daytime wear and creates an uplifting, energizing vibe."
      }
      if (lowerMessage.includes("oriental") || lowerMessage.includes("warm")) {
        return "Our 'Midnight Elegance' is stunning - it combines vanilla, musk, and sandalwood for a sophisticated, warm fragrance. Perfect for evening wear and special occasions!"
      }
      return "I'd love to help you find the perfect fragrance! Could you tell me more about your preferences? Do you prefer floral, fresh, oriental, or woody scents?"
    }

    if (lowerMessage.includes("price") || lowerMessage.includes("cost")) {
      return "Our fragrances range from $155 to $210. We believe in offering luxury at fair prices. All our bottles are crafted with premium ingredients and beautiful packaging. Would you like to know about any specific fragrance?"
    }

    if (lowerMessage.includes("how to use") || lowerMessage.includes("apply")) {
      return "For the best results: Apply to pulse points (wrists, neck, behind ears) and let the fragrance settle. A single spray is usually enough - our fragrances are concentrated and long-lasting (8-12 hours). Avoid rubbing your wrists together as this breaks down the fragrance molecules."
    }

    if (lowerMessage.includes("shipping") || lowerMessage.includes("delivery")) {
      return "We offer free shipping on orders over $300! Standard shipping takes 5-7 business days. We also offer express shipping for faster delivery. All packages are beautifully wrapped and ready as gifts."
    }

    if (lowerMessage.includes("return") || lowerMessage.includes("refund")) {
      return "We have a 30-day satisfaction guarantee. If you're not completely satisfied with your purchase, you can return it within 30 days for a full refund. Contact our customer service for details."
    }

    if (lowerMessage.includes("best") || lowerMessage.includes("top rated") || lowerMessage.includes("popular")) {
      return "Our best sellers are 'Rose Garden' and 'Midnight Elegance' - both have 4.9+ star ratings! 'Golden Hour' is also extremely popular for its sophisticated bergamot and jasmine blend. Would you like more details about any of these?"
    }

    return "That's a great question! For more specific information about our fragrances, ingredients, or services, feel free to ask. I'm here to help you find exactly what you're looking for in your next signature scent!"
  }

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!input.trim()) return

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setLoading(true)

    // Simulate AI response delay
    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: generateAIResponse(input),
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, aiResponse])
      setLoading(false)
    }, 600)
  }

  return (
    <>
      <Navbar />
      <div className="pt-24 pb-20 px-4 sm:px-6 lg:px-8 bg-background min-h-screen flex flex-col">
        <div className="max-w-4xl mx-auto w-full flex-1 flex flex-col">
          <div className="mb-8">
            <h1 className="font-display text-4xl font-bold text-foreground mb-2">Fragrance Consultant</h1>
            <p className="font-body text-muted-foreground">Chat with our AI to find your perfect scent</p>
          </div>

          {/* Chat Messages */}
          <div className="flex-1 mb-6 bg-card border border-border rounded-lg p-6 overflow-y-auto space-y-4 max-h-96">
            {messages.map((message) => (
              <div key={message.id} className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-xl px-4 py-3 rounded-lg ${
                    message.role === "user"
                      ? "bg-accent text-accent-foreground rounded-br-none"
                      : "bg-muted text-foreground rounded-bl-none"
                  }`}
                >
                  <p className="font-body text-sm leading-relaxed">{message.content}</p>
                  <p className="font-body text-xs opacity-70 mt-1">
                    {message.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                  </p>
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="bg-muted text-foreground px-4 py-3 rounded-lg rounded-bl-none flex items-center gap-2">
                  <Loader size={16} className="animate-spin" />
                  <span className="font-body text-sm">Typing...</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Form */}
          <form onSubmit={handleSendMessage} className="flex gap-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask me about fragrances..."
              disabled={loading}
              className="flex-1 px-4 py-3 bg-input border border-border rounded-lg font-body text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent disabled:opacity-50"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="px-6 py-3 bg-accent text-accent-foreground rounded-lg hover:opacity-90 transition disabled:opacity-50 flex items-center gap-2 font-body font-semibold"
            >
              <Send size={18} />
            </button>
          </form>

          {/* Quick Questions */}
          <div className="mt-8 pt-8 border-t border-border">
            <p className="font-body text-sm text-muted-foreground mb-3">Quick questions:</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {[
                "What fragrance would you recommend?",
                "How should I apply fragrance?",
                "What's your best seller?",
                "Do you offer free shipping?",
              ].map((question) => (
                <button
                  key={question}
                  onClick={() => setInput(question)}
                  className="px-4 py-2 text-left text-sm border border-border rounded-lg text-foreground hover:bg-muted transition font-body"
                >
                  {question}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  )
}
