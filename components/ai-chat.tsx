"use client"

import { useState, useRef, useEffect } from "react"
import Link from "next/link"
import { MessageCircle, Send, X, ExternalLink } from "lucide-react"

interface Message {
  id: string
  role: "user" | "assistant"
  content: string
}

export default function AIChat() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content: "Hello! Need help finding a fragrance? Ask me anything about our collection!",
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

  const generateQuickResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase()

    if (lowerMessage.includes("recommendation") || lowerMessage.includes("suggest") || lowerMessage.includes("help")) {
      return "I'd love to help! Are you looking for something floral, fresh, or warm and exotic? Tell me more about your preferences!"
    }
    if (lowerMessage.includes("price")) {
      return "Our fragrances range from $155-$210. All feature premium ingredients and beautiful packaging."
    }
    if (lowerMessage.includes("hi") || lowerMessage.includes("hello")) {
      return "Hi there! Welcome to Lumière. How can I help you today?"
    }
    return "That's a great question! Visit our chat page for more detailed assistance. 💬"
  }

  const handleSend = () => {
    if (input.trim()) {
      setMessages((prev) => [...prev, { id: Date.now().toString(), role: "user", content: input }])
      setInput("")
      setLoading(true)

      setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          {
            id: (Date.now() + 1).toString(),
            role: "assistant",
            content: generateQuickResponse(input),
          },
        ])
        setLoading(false)
      }, 400)
    }
  }

  return (
    <>
      {/* Chat Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-8 right-8 p-4 bg-accent text-accent-foreground rounded-full shadow-lg hover:opacity-90 transition z-40"
      >
        <MessageCircle size={24} />
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-8 w-96 bg-card border border-border rounded-lg shadow-xl z-40 flex flex-col max-h-96">
          {/* Header */}
          <div className="p-4 border-b border-border bg-primary/10 flex justify-between items-center">
            <h3 className="font-display font-semibold text-foreground">Fragrance Assistant</h3>
            <button onClick={() => setIsOpen(false)} className="p-1 hover:bg-muted rounded transition text-foreground">
              <X size={18} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.map((msg) => (
              <div key={msg.id} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-xs px-3 py-2 rounded-lg text-sm font-body ${
                    msg.role === "user" ? "bg-primary text-primary-foreground" : "bg-muted text-foreground"
                  }`}
                >
                  {msg.content}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="bg-muted text-foreground px-3 py-2 rounded-lg text-sm font-body">Typing...</div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-4 border-t border-border flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleSend()}
              placeholder="Ask me..."
              className="flex-1 px-3 py-2 bg-input border border-border rounded text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-accent"
            />
            <button
              onClick={handleSend}
              className="p-2 bg-accent text-accent-foreground rounded hover:opacity-90 transition"
            >
              <Send size={16} />
            </button>
          </div>

          {/* Link to Full Chat */}
          <div className="px-4 pb-4">
            <Link
              href="/chat"
              className="flex items-center gap-2 text-xs text-accent hover:opacity-80 transition font-body"
            >
              Open full chat
              <ExternalLink size={12} />
            </Link>
          </div>
        </div>
      )}
    </>
  )
}
