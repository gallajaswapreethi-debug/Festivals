"use client"

import Image from "next/image"
import Link from "next/link"
import { Heart, MapPin, Calendar, Tag } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useFavorites } from "@/components/favorites-provider"
import type { Festival } from "@/lib/festivals-data"

const categoryColors: Record<string, string> = {
  Religious: "bg-primary/15 text-primary",
  Cultural: "bg-secondary/20 text-secondary-foreground",
  Harvest: "bg-accent/15 text-accent",
  National: "bg-primary/10 text-primary",
  Seasonal: "bg-accent/20 text-accent-foreground",
}

export function FestivalCard({ festival }: { festival: Festival }) {
  const { toggleFavorite, isFavorite } = useFavorites()
  const fav = isFavorite(festival.id)

  return (
    <div className="group relative overflow-hidden rounded-xl border border-border bg-card shadow-sm transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={festival.image}
          alt={festival.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
        <Button
          variant="ghost"
          size="icon"
          onClick={(e) => {
            e.preventDefault()
            toggleFavorite(festival.id)
          }}
          className="absolute top-3 right-3 h-9 w-9 rounded-full bg-background/80 backdrop-blur-sm text-foreground hover:bg-background hover:text-primary"
        >
          <Heart className={`h-4 w-4 ${fav ? "fill-primary text-primary" : ""}`} />
          <span className="sr-only">{fav ? "Remove from favorites" : "Add to favorites"}</span>
        </Button>
        <div className="absolute bottom-3 left-3">
          <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium ${categoryColors[festival.category] || "bg-muted text-muted-foreground"}`}>
            <Tag className="h-3 w-3" />
            {festival.category}
          </span>
        </div>
      </div>
      <Link href={`/festival/${festival.id}`} className="block p-4">
        <h3 className="font-serif text-lg font-bold text-foreground group-hover:text-primary transition-colors text-balance">
          {festival.name}
        </h3>
        <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1">
            <MapPin className="h-3 w-3" />
            {festival.country}
          </span>
          <span className="inline-flex items-center gap-1">
            <Calendar className="h-3 w-3" />
            {festival.date}
          </span>
        </div>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
          {festival.shortDescription}
        </p>
      </Link>
    </div>
  )
}
