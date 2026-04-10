"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Sparkles, Church, Palette, Wheat, Flag, Sun } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SearchBar } from "@/components/search-bar"
import { FestivalCard } from "@/components/festival-card"
import { CountdownTimer } from "@/components/countdown-timer"
import { WorldMapSection } from "@/components/world-map-section"
import { useFestivals } from "@/hooks/use-festivals"
import { Loader2 } from "lucide-react"

const categoryIcons: Record<string, React.ReactNode> = {
  Religious: <Church className="h-6 w-6" />,
  Cultural: <Palette className="h-6 w-6" />,
  Harvest: <Wheat className="h-6 w-6" />,
  National: <Flag className="h-6 w-6" />,
  Seasonal: <Sun className="h-6 w-6" />,
}

const categoryDescriptions: Record<string, string> = {
  Religious: "Celebrations rooted in spiritual and religious traditions",
  Cultural: "Festivals showcasing unique cultural heritage and customs",
  Harvest: "Traditions celebrating the bounty of the earth",
  National: "Events marking national pride and historical milestones",
  Seasonal: "Celebrations of nature's changing cycles and seasons",
}

export default function HomePage() {
  const { festivals, loading, error } = useFestivals()

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <span className="ml-2 text-lg font-medium text-muted-foreground">Loading festivals...</span>
      </div>
    )
  }

  if (error || !festivals || festivals.length === 0) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-lg font-medium text-destructive">Failed to load festivals from database.</p>
      </div>
    )
  }

  const featuredFestival = festivals[0]
  const upcomingFestivals = [...festivals]
    .sort(
      (a, b) => new Date(a.nextDate || new Date()).getTime() - new Date(b.nextDate || new Date()).getTime()
    )
    .filter((f) => f.nextDate && new Date(f.nextDate) > new Date())
    .slice(0, 6)

  const nextFestival =
    [...festivals]
      .sort(
        (a, b) =>
          new Date(a.nextDate || new Date()).getTime() - new Date(b.nextDate || new Date()).getTime()
      )
      .find((f) => f.nextDate && new Date(f.nextDate) > new Date()) || festivals[0]

  return (
    <>
      {/* Hero Section */}
      <section className="relative flex min-h-[90vh] items-center justify-center overflow-hidden">
        <Image
          src="/images/hero-festival.jpg"
          alt="Vibrant festival celebration with colorful lanterns"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-foreground/60" />
        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/20 px-4 py-1.5 text-sm font-medium text-primary-foreground backdrop-blur-sm border border-primary-foreground/20 mb-6">
            <Sparkles className="h-4 w-4" />
            Discover World Celebrations
          </span>
          <h1 className="font-serif text-4xl font-bold leading-tight text-primary-foreground md:text-6xl lg:text-7xl text-balance">
            Festivals & World Traditions
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-primary-foreground/85 md:text-xl">
            Journey through the vibrant tapestry of global celebrations.
            Discover the history, rituals, food, and joy that unite cultures
            across the world.
          </p>
          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Button
              asChild
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-xl px-8 text-base"
            >
              <Link href="/explore/country">
                Explore Festivals
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="rounded-xl border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground px-8 text-base"
            >
              <Link href="/about">Learn More</Link>
            </Button>
          </div>
          <div className="mt-10">
            <SearchBar className="mx-auto max-w-xl" />
          </div>
        </div>
      </section>

      {/* Featured Festival of the Month */}
      <section className="py-16 lg:py-24 bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="mb-10 text-center">
            <span className="inline-block rounded-full bg-primary/10 px-4 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
              Featured Festival
            </span>
            <h2 className="mt-3 font-serif text-3xl font-bold text-foreground lg:text-4xl text-balance">
              Festival of the Month
            </h2>
          </div>
          <div className="grid gap-8 lg:grid-cols-2 items-center">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
              <Image
                src={featuredFestival.image}
                alt={featuredFestival.name}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/50 to-transparent" />
              <div className="absolute bottom-6 left-6">
                <span className="rounded-full bg-primary px-3 py-1 text-xs font-medium text-primary-foreground">
                  {featuredFestival.category}
                </span>
              </div>
            </div>
            <div className="flex flex-col justify-center">
              <h3 className="font-serif text-3xl font-bold text-foreground lg:text-4xl">
                {featuredFestival.name}
              </h3>
              <p className="mt-1 text-sm font-medium text-primary">
                {featuredFestival.country} &middot; {featuredFestival.date}
              </p>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                {featuredFestival.shortDescription}
              </p>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                {featuredFestival.historicalBackground?.slice(0, 250) || featuredFestival.shortDescription}
              </p>
              <div className="mt-6">
                <CountdownTimer
                  targetDate={nextFestival.nextDate || new Date(new Date().getFullYear() + 1, 0, 1).toISOString()}
                  festivalName={nextFestival.name}
                />
              </div>
              <div className="mt-6">
                <Button
                  asChild
                  className="rounded-xl bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  <Link href={`/festival/${featuredFestival.id}`}>
                    Read Full Story
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="mb-10 text-center">
            <span className="inline-block rounded-full bg-accent/10 px-4 py-1 text-xs font-semibold uppercase tracking-wider text-accent">
              Browse by Type
            </span>
            <h2 className="mt-3 font-serif text-3xl font-bold text-foreground lg:text-4xl text-balance">
              Festival Categories
            </h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {["Religious", "Cultural", "Harvest", "National", "Seasonal"].map(
              (cat) => (
                <Link
                  key={cat}
                  href={`/explore/country?category=${cat}`}
                  className="group flex flex-col items-center rounded-2xl border border-border bg-card p-6 text-center shadow-sm transition-all duration-300 hover:shadow-lg hover:-translate-y-1 hover:border-primary/30"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    {categoryIcons[cat]}
                  </div>
                  <h3 className="mt-4 font-serif text-lg font-semibold text-foreground">
                    {cat}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    {categoryDescriptions[cat]}
                  </p>
                </Link>
              )
            )}
          </div>
        </div>
      </section>

      {/* World Map Section */}
      <WorldMapSection />

      {/* Upcoming Festivals Grid */}
      <section className="py-16 lg:py-24 bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="mb-10 flex flex-col items-center justify-between gap-4 md:flex-row">
            <div>
              <span className="inline-block rounded-full bg-secondary/20 px-4 py-1 text-xs font-semibold uppercase tracking-wider text-secondary-foreground">
                Coming Up
              </span>
              <h2 className="mt-3 font-serif text-3xl font-bold text-foreground lg:text-4xl">
                Upcoming Festivals
              </h2>
            </div>
            <Button
              asChild
              variant="outline"
              className="rounded-xl border-border hover:border-primary hover:text-primary"
            >
              <Link href="/explore/country">
                View All
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {upcomingFestivals.map((festival) => (
              <FestivalCard key={festival.id} festival={festival} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-4xl px-4 text-center lg:px-8">
          <h2 className="font-serif text-3xl font-bold text-foreground lg:text-4xl text-balance">
            Ready to Explore the World&apos;s Celebrations?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl leading-relaxed text-muted-foreground">
            From the vibrant colors of Holi to the lantern-lit skies of Yi Peng,
            every festival tells a story worth discovering.
          </p>
          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Button
              asChild
              size="lg"
              className="rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 px-8"
            >
              <Link href="/explore/country">
                Start Exploring
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="rounded-xl px-8"
            >
              <Link href="/explore/month">Browse by Month</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
