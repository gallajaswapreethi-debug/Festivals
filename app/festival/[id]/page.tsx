"use client"

import { use } from "react"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import {
  ArrowLeft,
  MapPin,
  Calendar,
  Tag,
  Heart,
  BookOpen,
  Star,
  UtensilsCrossed,
  Shirt,
  Lightbulb,
  Sparkles,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { CountdownTimer } from "@/components/countdown-timer"
import { FestivalCard } from "@/components/festival-card"
import { CommentSection } from "@/components/comment-section"
import { useFavorites } from "@/components/favorites-provider"
import { useFestival, useFestivals } from "@/hooks/use-festivals"
import { Loader2 } from "lucide-react"

function DetailSection({
  icon,
  title,
  children,
}: {
  icon: React.ReactNode
  title: string
  children: React.ReactNode
}) {
  return (
    <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
      <div className="mb-4 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
          {icon}
        </div>
        <h2 className="font-serif text-xl font-bold text-foreground">{title}</h2>
      </div>
      {children}
    </div>
  )
}

export default function FestivalDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = use(params)
  const { festival, loading, error } = useFestival(id)
  const { festivals } = useFestivals()

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center pt-20">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <span className="ml-2 text-lg font-medium text-muted-foreground">Loading festival details...</span>
      </div>
    )
  }

  if (error || !festival) {
    notFound()
  }

  const relatedFestivals = festivals
    .filter((f) => f.id !== festival.id)
    .filter(
      (f) =>
        f.category === festival.category || f.country === festival.country
    )
    .slice(0, 3)

  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[60vh] items-end overflow-hidden">
        <Image
          src={festival.image}
          alt={festival.name}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/40 to-transparent" />
        <div className="relative z-10 w-full pb-12 pt-32">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <Link
              href="/"
              className="mb-4 inline-flex items-center gap-1.5 text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </Link>
            <div className="flex flex-wrap items-center gap-3 mb-3">
              <span className="inline-flex items-center gap-1 rounded-full bg-primary/80 px-3 py-1 text-xs font-medium text-primary-foreground backdrop-blur-sm">
                <Tag className="h-3 w-3" />
                {festival.category}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-primary-foreground/20 px-3 py-1 text-xs font-medium text-primary-foreground backdrop-blur-sm">
                <MapPin className="h-3 w-3" />
                {festival.country}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-primary-foreground/20 px-3 py-1 text-xs font-medium text-primary-foreground backdrop-blur-sm">
                <Calendar className="h-3 w-3" />
                {festival.date}
              </span>
            </div>
            <h1 className="font-serif text-4xl font-bold text-primary-foreground md:text-5xl lg:text-6xl">
              {festival.name}
            </h1>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-primary-foreground/85">
              {festival.shortDescription}
            </p>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-3">
            {/* Main content */}
            <div className="flex flex-col gap-8 lg:col-span-2">
              <DetailSection
                icon={<BookOpen className="h-5 w-5" />}
                title="Historical Background"
              >
                <p className="leading-relaxed text-muted-foreground">
                  {festival.historicalBackground || "Historical background details are not available yet."}
                </p>
              </DetailSection>

              <DetailSection
                icon={<Sparkles className="h-5 w-5" />}
                title="Cultural Significance"
              >
                <p className="leading-relaxed text-muted-foreground">
                  {festival.culturalSignificance || "Cultural significance details are not available yet."}
                </p>
              </DetailSection>

              <DetailSection
                icon={<Star className="h-5 w-5" />}
                title="Unique Rituals & Traditions"
              >
                {!festival.rituals?.length ? (
                  <p className="text-sm text-muted-foreground">No rituals documented yet.</p>
                ) : (
                  <ul className="flex flex-col gap-3">
                    {festival.rituals.map((ritual, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
                          {i + 1}
                        </span>
                        <span className="leading-relaxed text-muted-foreground">
                          {ritual}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </DetailSection>

              <DetailSection
                icon={<UtensilsCrossed className="h-5 w-5" />}
                title="Traditional Food"
              >
                {!festival.traditionalFood?.length ? (
                  <p className="text-sm text-muted-foreground">No traditional food documented yet.</p>
                ) : (
                  <ul className="flex flex-col gap-3">
                    {festival.traditionalFood.map((food, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <span className="mt-0.5 h-2 w-2 shrink-0 rounded-full bg-secondary" />
                        <span className="leading-relaxed text-muted-foreground">
                          {food}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </DetailSection>

              <DetailSection
                icon={<Shirt className="h-5 w-5" />}
                title="Dress Code & Costumes"
              >
                <p className="leading-relaxed text-muted-foreground">
                  {festival.dressCode || "No specific dress code details available."}
                </p>
              </DetailSection>

              <DetailSection
                icon={<Lightbulb className="h-5 w-5" />}
                title="Interesting Facts"
              >
                {!festival.interestingFacts?.length ? (
                  <p className="text-sm text-muted-foreground">No interesting facts documented yet.</p>
                ) : (
                  <ul className="flex flex-col gap-3">
                    {festival.interestingFacts.map((fact, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <span className="mt-0.5 h-2 w-2 shrink-0 rounded-full bg-accent" />
                        <span className="leading-relaxed text-muted-foreground">
                          {fact}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </DetailSection>

              {/* Image Gallery */}
              <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                <h2 className="mb-4 font-serif text-xl font-bold text-foreground">
                  Gallery
                </h2>
                <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
                  {[festival.image, festival.image, festival.image].map(
                    (img, i) => (
                      <div
                        key={i}
                        className="relative aspect-square overflow-hidden rounded-xl"
                      >
                        <Image
                          src={img}
                          alt={`${festival.name} gallery image ${i + 1}`}
                          fill
                          className="object-cover transition-transform duration-300 hover:scale-110"
                          sizes="(max-width: 768px) 50vw, 25vw"
                        />
                      </div>
                    )
                  )}
                </div>
              </div>

              {/* Comments */}
              <CommentSection festivalId={festival.id} />
            </div>

            {/* Sidebar */}
            <div className="flex flex-col gap-6">
              {/* Favorite & Countdown */}
              <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                <FavoriteButton festivalId={festival.id} />
                <div className="mt-6">
                  <CountdownTimer
                    targetDate={festival.nextDate || new Date(new Date().getFullYear() + 1, 0, 1).toISOString()}
                    festivalName={festival.name}
                  />
                </div>
              </div>

              {/* Quick Facts */}
              <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                <h3 className="mb-4 font-serif text-lg font-bold text-foreground">
                  Quick Facts
                </h3>
                <dl className="flex flex-col gap-3">
                  {[
                    { label: "Country", value: festival.country },
                    { label: "Celebration", value: festival.date },
                    { label: "Category", value: festival.category },
                    { label: "Continent", value: festival.continent },
                  ].map((item) => (
                    <div key={item.label}>
                      <dt className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                        {item.label}
                      </dt>
                      <dd className="mt-0.5 text-sm font-semibold text-foreground">
                        {item.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* Related Festivals */}
              {relatedFestivals.length > 0 && (
                <div className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                  <h3 className="mb-4 font-serif text-lg font-bold text-foreground">
                    Related Festivals
                  </h3>
                  <div className="flex flex-col gap-3">
                    {relatedFestivals.map((rf) => (
                      <Link
                        key={rf.id}
                        href={`/festival/${rf.id}`}
                        className="flex items-center gap-3 rounded-xl p-2 transition-colors hover:bg-muted"
                      >
                        <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg">
                          <Image
                            src={rf.image}
                            alt={rf.name}
                            fill
                            className="object-cover"
                            sizes="48px"
                          />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-foreground">
                            {rf.name}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {rf.country}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

function FavoriteButton({ festivalId }: { festivalId: string }) {
  const { toggleFavorite, isFavorite } = useFavorites()
  const fav = isFavorite(festivalId)

  return (
    <Button
      onClick={() => toggleFavorite(festivalId)}
      className={`w-full rounded-xl ${fav
          ? "bg-primary text-primary-foreground hover:bg-primary/90"
          : "bg-muted text-foreground hover:bg-primary/10 hover:text-primary"
        }`}
    >
      <Heart className={`mr-2 h-4 w-4 ${fav ? "fill-current" : ""}`} />
      {fav ? "Saved to Favorites" : "Add to Favorites"}
    </Button>
  )
}
