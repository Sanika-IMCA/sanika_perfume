import Link from "next/link"

export default function Hero() {
  return (
    <section className="pt-24 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background to-muted/20">
      <div className="max-w-7xl mx-auto text-center">
        <h1 className="font-display text-5xl sm:text-7xl font-bold text-foreground mb-6 leading-tight">
          <span className="text-balance">Artistry in Every Drop</span>
        </h1>
        <p className="font-body text-lg text-muted-foreground max-w-2xl mx-auto mb-12">
          Discover meticulously crafted fragrances that tell stories of elegance, passion, and sophistication.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/shop" className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-body hover:opacity-90 transition">
            Explore Collection
          </Link>
          <a
            href="/quiz"
            className="px-8 py-3 border border-primary text-primary rounded-lg font-body hover:bg-primary/10 transition"
          >
            Take the Quiz
          </a>
        </div>
      </div>
    </section>
  )
}
