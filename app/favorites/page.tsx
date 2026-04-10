"use client"

import Link from "next/link"
import { Heart, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { FestivalCard } from "@/components/festival-card"
import { useFavorites } from "@/components/favorites-provider"
import { useFestivals } from "@/hooks/use-festivals"
import { Loader2 } from "lucide-react"

export default function FavoritesPage() {
  const { favorites } = useFavorites()
  const { festivals, loading, error } = useFestivals()
  
  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center pt-20">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <span className="ml-2 text-lg font-medium text-muted-foreground">Loading favorites...</span>
      </div>
    )
  }

  const favoriteFestivals = festivals?.filter((f) => favorites.includes(f.id)) || []

  return (
    <div className="pt-24 pb-16">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mb-10">
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
            <Heart className="h-4 w-4" />
            <span>My Collection</span>
          </div>
          <h1 className="font-serif text-3xl font-bold text-foreground lg:text-5xl">
            My Favorites
          </h1>
          <p className="mt-3 max-w-2xl text-muted-foreground leading-relaxed">
            Your personally curated collection of festivals from around the world.
          </p>
        </div>

        {favoriteFestivals.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {favoriteFestivals.map((festival) => (
              <FestivalCard key={festival.id} festival={festival} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-border bg-card py-20 text-center">
            <Heart className="h-12 w-12 text-muted-foreground/50" />
            <h3 className="mt-4 font-serif text-xl font-bold text-foreground">
              No favorites yet
            </h3>
            <p className="mt-2 max-w-sm text-sm text-muted-foreground">
              Start exploring and click the heart icon on any festival card to save it to your collection.
            </p>
            <Button
              asChild
              className="mt-6 rounded-xl bg-primary text-primary-foreground hover:bg-primary/90"
            >
              <Link href="/explore/country">
                Explore Festivals
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
