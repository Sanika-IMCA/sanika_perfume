import Link from "next/link"

export default function CommunityPreview() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="font-display text-4xl font-bold text-foreground mb-4">Join Our Community</h2>
        <p className="font-body text-muted-foreground mb-8 max-w-2xl mx-auto">
          Connect with fragrance enthusiasts, share reviews, and discover new scents from our vibrant community of
          2,400+ members.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/community"
            className="px-8 py-3 bg-accent text-accent-foreground rounded-lg hover:opacity-90 transition font-body"
          >
            Explore Community
          </Link>
          <Link
            href="/community/members"
            className="px-8 py-3 border border-accent text-accent rounded-lg hover:bg-accent/10 transition font-body"
          >
            View Members
          </Link>
        </div>
      </div>
    </section>
  )
}
