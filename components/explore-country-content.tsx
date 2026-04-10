"use client"

import { useState, useMemo } from "react"
import { useSearchParams } from "next/navigation"
import { Search, Filter, X, Globe, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import { FestivalCard } from "@/components/festival-card"
import {
  countries,
  categories,
} from "@/lib/festivals-data"
import { useFestivals } from "@/hooks/use-festivals"
import { Loader2 } from "lucide-react"

export function ExploreCountryContent() {
  const searchParams = useSearchParams()
  const initialSearch = searchParams.get("search") || ""
  const initialCategory = searchParams.get("category") || ""
  const initialCountry = searchParams.get("country") || ""

  const [query, setQuery] = useState(initialSearch)
  const [selectedCountry, setSelectedCountry] = useState(initialCountry)
  const [selectedCategory, setSelectedCategory] = useState(initialCategory)
  
  const { festivals, loading, error } = useFestivals()

  const filteredFestivals = useMemo(() => {
    let result = festivals || []

    if (query.trim()) {
      const q = query.toLowerCase()
      result = result.filter(
        (f) =>
          f.name.toLowerCase().includes(q) ||
          f.country.toLowerCase().includes(q) ||
          f.monthName.toLowerCase().includes(q) ||
          f.category.toLowerCase().includes(q) ||
          f.shortDescription.toLowerCase().includes(q)
      )
    }

    if (selectedCountry) {
      result = result.filter(
        (f) => f.country.toLowerCase() === selectedCountry.toLowerCase()
      )
    }

    if (selectedCategory) {
      result = result.filter(
        (f) => f.category.toLowerCase() === selectedCategory.toLowerCase()
      )
    }

    return result
  }, [query, selectedCountry, selectedCategory, festivals])

  const hasFilters = query || selectedCountry || selectedCategory

  function clearFilters() {
    setQuery("")
    setSelectedCountry("")
    setSelectedCategory("")
  }

  return (
    <div className="pt-24 pb-16">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        {/* Header */}
        <div className="mb-10">
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
            <Globe className="h-4 w-4" />
            <span>Explore</span>
          </div>
          <h1 className="font-serif text-3xl font-bold text-foreground lg:text-5xl text-balance">
            Explore by Country
          </h1>
          <p className="mt-3 max-w-2xl text-muted-foreground leading-relaxed">
            Discover festivals from around the world. Filter by country, category, or search for specific celebrations.
          </p>
        </div>

        {loading && (
          <div className="flex justify-center py-20">
             <Loader2 className="h-8 w-8 animate-spin text-primary" />
             <span className="ml-2 text-lg font-medium text-muted-foreground">Loading festivals...</span>
          </div>
        )}
        
        {error && (
          <div className="flex justify-center py-20">
             <p className="text-lg font-medium text-destructive">Failed to load festivals.</p>
          </div>
        )}

        {!loading && !error && (
        <>
        {/* Filters */}
        <div className="mb-8 flex flex-col gap-4 rounded-2xl border border-border bg-card p-6 shadow-sm">
          <div className="flex flex-col gap-4 md:flex-row">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search festivals..."
                className="w-full rounded-xl border border-border bg-background py-2.5 pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
              />
            </div>

            {/* Country filter */}
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground pointer-events-none" />
              <select
                value={selectedCountry}
                onChange={(e) => setSelectedCountry(e.target.value)}
                className="appearance-none rounded-xl border border-border bg-background py-2.5 pl-10 pr-10 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all cursor-pointer"
              >
                <option value="">All Countries</option>
                {countries.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            {/* Category filter */}
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground pointer-events-none" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="appearance-none rounded-xl border border-border bg-background py-2.5 pl-10 pr-10 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all cursor-pointer"
              >
                <option value="">All Categories</option>
                {categories.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {hasFilters && (
            <div className="flex items-center gap-2">
              <span className="text-xs text-muted-foreground">
                {filteredFestivals.length} result{filteredFestivals.length !== 1 ? "s" : ""}
              </span>
              <Button
                variant="ghost"
                size="sm"
                onClick={clearFilters}
                className="h-7 rounded-lg text-xs text-muted-foreground hover:text-primary"
              >
                <X className="mr-1 h-3 w-3" />
                Clear filters
              </Button>
            </div>
          )}
        </div>

        {/* Results */}
        {filteredFestivals.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredFestivals.map((festival) => (
              <FestivalCard key={festival.id} festival={festival} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-border bg-card py-20 text-center">
            <Globe className="h-12 w-12 text-muted-foreground/50" />
            <h3 className="mt-4 font-serif text-xl font-bold text-foreground">
              No festivals found
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Try adjusting your filters or search query.
            </p>
            <Button
              onClick={clearFilters}
              className="mt-4 rounded-xl bg-primary text-primary-foreground hover:bg-primary/90"
            >
              Clear all filters
            </Button>
          </div>
        )}
        </>
        )}
      </div>
    </div>
  )
}
