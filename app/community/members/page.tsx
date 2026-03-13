"use client"

import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import { Users, Search } from "lucide-react"
import { useState } from "react"

interface Member {
  id: number
  name: string
  avatar: string
  joinDate: string
  posts: number
  followers: number
  bio: string
}

const members: Member[] = [
  {
    id: 1,
    name: "Sarah M.",
    avatar: "/diverse-female-avatar.png",
    joinDate: "6 months ago",
    posts: 47,
    followers: 234,
    bio: "Fragrance enthusiast and collector",
  },
  {
    id: 2,
    name: "James K.",
    avatar: "/male-avatar.png",
    joinDate: "8 months ago",
    posts: 32,
    followers: 156,
    bio: "Exploring the world of luxury scents",
  },
  {
    id: 3,
    name: "Emma R.",
    avatar: "/diverse-female-avatar.png",
    joinDate: "3 months ago",
    posts: 28,
    followers: 189,
    bio: "Beauty and fragrance blogger",
  },
  {
    id: 4,
    name: "Michael P.",
    avatar: "/male-avatar.png",
    joinDate: "1 year ago",
    posts: 61,
    followers: 312,
    bio: "Fragrance connoisseur and advisor",
  },
]

export default function Members() {
  const [searchQuery, setSearchQuery] = useState("")

  const filtered = members.filter((m) => m.name.toLowerCase().includes(searchQuery.toLowerCase()))

  return (
    <>
      <Navbar />
      <div className="pt-24 pb-20 px-4 sm:px-6 lg:px-8 bg-background">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-2">
              <Users size={28} className="text-accent" />
              <h1 className="font-display text-4xl font-bold text-foreground">Community Members</h1>
            </div>
            <p className="font-body text-muted-foreground">Connect with fragrance enthusiasts from around the world</p>
          </div>

          {/* Search */}
          <div className="mb-8 relative">
            <Search size={18} className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search members..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-input border border-border rounded-lg font-body text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
            />
          </div>

          {/* Members Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filtered.map((member) => (
              <div
                key={member.id}
                className="p-6 bg-card border border-border rounded-lg hover:border-accent transition text-center"
              >
                <img
                  src={member.avatar || "/placeholder.svg"}
                  alt={member.name}
                  className="w-16 h-16 rounded-full mx-auto mb-4 bg-muted"
                />
                <h3 className="font-display font-semibold text-foreground mb-1">{member.name}</h3>
                <p className="font-body text-xs text-muted-foreground mb-3">{member.bio}</p>
                <p className="font-body text-xs text-muted-foreground mb-4">Joined {member.joinDate}</p>
                <div className="flex justify-center gap-4 mb-4 pb-4 border-b border-border">
                  <div>
                    <p className="font-display font-bold text-accent">{member.posts}</p>
                    <p className="font-body text-xs text-muted-foreground">Posts</p>
                  </div>
                  <div>
                    <p className="font-display font-bold text-accent">{member.followers}</p>
                    <p className="font-body text-xs text-muted-foreground">Followers</p>
                  </div>
                </div>
                <button className="w-full px-4 py-2 border border-accent text-accent rounded-lg hover:bg-accent/10 transition font-body text-sm">
                  Follow
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </>
  )
}
