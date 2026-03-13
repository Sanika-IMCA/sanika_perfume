"use client"

import { useState } from "react"
import Link from "next/link"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import { Users, MessageSquare, Heart, Share2, Plus } from "lucide-react"

interface Post {
  id: number
  author: string
  avatar: string
  title: string
  content: string
  category: string
  likes: number
  comments: number
  timestamp: string
  liked: boolean
}

interface Review {
  id: number
  author: string
  avatar: string
  productName: string
  rating: number
  title: string
  content: string
  helpful: number
  timestamp: string
}

const communityPosts: Post[] = [
  {
    id: 1,
    author: "Sarah M.",
    avatar: "/diverse-female-avatar.png",
    title: "My Review: Midnight Elegance - A Game Changer!",
    content:
      "I've been wearing Midnight Elegance for two weeks now and I'm completely obsessed. The vanilla and musk blend beautifully and lasts all day. Highly recommend for anyone who loves warm, sophisticated scents!",
    category: "Reviews",
    likes: 234,
    comments: 18,
    timestamp: "2 days ago",
    liked: false,
  },
  {
    id: 2,
    author: "James K.",
    avatar: "/male-avatar.png",
    title: "Question: Best fragrance for first date?",
    content:
      "Planning a first date and want to make a good impression. I prefer fresh scents but not too overpowering. Any recommendations from the Lumière collection?",
    category: "Discussion",
    likes: 156,
    comments: 42,
    timestamp: "3 days ago",
    liked: false,
  },
  {
    id: 3,
    author: "Emma R.",
    avatar: "/diverse-female-avatar.png",
    title: "Fragrance Layering Tips & Tricks",
    content:
      "Just discovered the art of fragrance layering! Combining Ocean Breeze with a light body lotion creates an amazing effect. Has anyone else tried this technique?",
    category: "Tips",
    likes: 189,
    comments: 25,
    timestamp: "1 week ago",
    liked: false,
  },
  {
    id: 4,
    author: "Michael P.",
    avatar: "/male-avatar.png",
    title: "Collection Update: Rose Garden is now my go-to!",
    content:
      "After years of trying different brands, I finally found my signature scent. Rose Garden from Lumière has everything - elegance, longevity, and a unique character. Worth every penny!",
    category: "Reviews",
    likes: 267,
    comments: 31,
    timestamp: "5 days ago",
    liked: false,
  },
]

const topReviews: Review[] = [
  {
    id: 1,
    author: "Lisa T.",
    avatar: "/diverse-female-avatar.png",
    productName: "Rose Garden",
    rating: 5,
    title: "Absolutely Stunning",
    content: "The perfect floral fragrance. Elegant, long-lasting, and not too heavy. Perfect for any occasion.",
    helpful: 456,
    timestamp: "1 month ago",
  },
  {
    id: 2,
    author: "David Chen",
    avatar: "/male-avatar.png",
    productName: "Ocean Breeze",
    rating: 4,
    title: "Great for Hot Weather",
    content: "Refreshing and clean. Love wearing this during summer. The citrus notes are really uplifting.",
    helpful: 234,
    timestamp: "2 weeks ago",
  },
  {
    id: 3,
    author: "Sophie L.",
    avatar: "/diverse-female-avatar.png",
    productName: "Midnight Elegance",
    rating: 5,
    title: "My Signature Scent",
    content: "I get compliments every time I wear this. The warmth of vanilla and musk is absolutely divine.",
    helpful: 389,
    timestamp: "3 weeks ago",
  },
]

export default function Community() {
  const [posts, setPosts] = useState<Post[]>(communityPosts)
  const [likedPosts, setLikedPosts] = useState<number[]>([])
  const [activeTab, setActiveTab] = useState<"posts" | "reviews">("posts")

  const toggleLike = (postId: number) => {
    setLikedPosts((prev) => {
      if (prev.includes(postId)) {
        return prev.filter((id) => id !== postId)
      }
      return [...prev, postId]
    })
  }

  return (
    <>
      <Navbar />
      <div className="pt-24 pb-20 px-4 sm:px-6 lg:px-8 bg-background">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-2">
              <Users size={28} className="text-accent" />
              <h1 className="font-display text-4xl font-bold text-foreground">Fragrance Community</h1>
            </div>
            <p className="font-body text-muted-foreground">
              Connect with other fragrance lovers, share reviews, and discover new scents
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 mb-12">
            <div className="p-6 bg-card border border-border rounded-lg text-center">
              <p className="font-display text-2xl font-bold text-accent mb-1">2.4K</p>
              <p className="font-body text-sm text-muted-foreground">Community Members</p>
            </div>
            <div className="p-6 bg-card border border-border rounded-lg text-center">
              <p className="font-display text-2xl font-bold text-accent mb-1">1.8K</p>
              <p className="font-body text-sm text-muted-foreground">Reviews & Posts</p>
            </div>
            <div className="p-6 bg-card border border-border rounded-lg text-center">
              <p className="font-display text-2xl font-bold text-accent mb-1">4.8★</p>
              <p className="font-body text-sm text-muted-foreground">Average Rating</p>
            </div>
          </div>

          {/* New Post Button */}
          <div className="mb-8 flex justify-end">
            <Link
              href="#"
              className="flex items-center gap-2 px-6 py-3 bg-accent text-accent-foreground rounded-lg hover:opacity-90 transition font-body"
            >
              <Plus size={18} />
              New Post
            </Link>
          </div>

          {/* Tabs */}
          <div className="flex gap-4 border-b border-border mb-8">
            <button
              onClick={() => setActiveTab("posts")}
              className={`px-4 py-3 font-body font-semibold border-b-2 transition ${
                activeTab === "posts" ? "border-accent text-accent" : "border-transparent text-muted-foreground"
              }`}
            >
              <MessageSquare size={18} className="inline mr-2" />
              Discussion & Tips
            </button>
            <button
              onClick={() => setActiveTab("reviews")}
              className={`px-4 py-3 font-body font-semibold border-b-2 transition ${
                activeTab === "reviews" ? "border-accent text-accent" : "border-transparent text-muted-foreground"
              }`}
            >
              <Heart size={18} className="inline mr-2" />
              Top Reviews
            </button>
          </div>

          {/* Content */}
          {activeTab === "posts" ? (
            <div className="space-y-6">
              {posts.map((post) => (
                <div
                  key={post.id}
                  className="p-6 bg-card border border-border rounded-lg hover:border-accent/50 transition"
                >
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={post.avatar || "/placeholder.svg"}
                        alt={post.author}
                        className="w-10 h-10 rounded-full bg-muted"
                      />
                      <div>
                        <p className="font-display font-semibold text-foreground">{post.author}</p>
                        <p className="font-body text-xs text-muted-foreground">{post.timestamp}</p>
                      </div>
                    </div>
                    <span className="px-3 py-1 bg-muted text-muted-foreground rounded-full text-xs font-body font-semibold">
                      {post.category}
                    </span>
                  </div>

                  {/* Content */}
                  <h3 className="font-display text-lg font-semibold text-foreground mb-2">{post.title}</h3>
                  <p className="font-body text-foreground text-sm leading-relaxed mb-6">{post.content}</p>

                  {/* Footer */}
                  <div className="flex items-center gap-6 pt-4 border-t border-border">
                    <button
                      onClick={() => toggleLike(post.id)}
                      className={`flex items-center gap-2 font-body text-sm transition ${
                        likedPosts.includes(post.id)
                          ? "text-destructive"
                          : "text-muted-foreground hover:text-destructive"
                      }`}
                    >
                      <Heart size={16} fill={likedPosts.includes(post.id) ? "currentColor" : "none"} />
                      {post.likes + (likedPosts.includes(post.id) ? 1 : 0)}
                    </button>
                    <button className="flex items-center gap-2 font-body text-sm text-muted-foreground hover:text-foreground transition">
                      <MessageSquare size={16} />
                      {post.comments}
                    </button>
                    <button className="flex items-center gap-2 font-body text-sm text-muted-foreground hover:text-foreground transition ml-auto">
                      <Share2 size={16} />
                      Share
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-6">
              {topReviews.map((review) => (
                <div
                  key={review.id}
                  className="p-6 bg-card border border-border rounded-lg hover:border-accent/50 transition"
                >
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={review.avatar || "/placeholder.svg"}
                        alt={review.author}
                        className="w-10 h-10 rounded-full bg-muted"
                      />
                      <div>
                        <p className="font-display font-semibold text-foreground">{review.author}</p>
                        <p className="font-body text-xs text-muted-foreground">{review.timestamp}</p>
                      </div>
                    </div>
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <span key={i} className={`text-lg ${i < review.rating ? "text-accent" : "text-muted"}`}>
                          ★
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Product and Review */}
                  <p className="font-body text-sm text-muted-foreground mb-1">{review.productName}</p>
                  <h3 className="font-display text-lg font-semibold text-foreground mb-2">{review.title}</h3>
                  <p className="font-body text-foreground text-sm leading-relaxed mb-6">{review.content}</p>

                  {/* Footer */}
                  <div className="flex items-center gap-4 pt-4 border-t border-border">
                    <button className="flex items-center gap-2 font-body text-sm text-muted-foreground hover:text-foreground transition">
                      <Heart size={16} />
                      Helpful ({review.helpful})
                    </button>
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
