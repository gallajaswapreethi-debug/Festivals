"use client"

import { useState } from "react"
import { Calendar, ChevronRight } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { months } from "@/lib/festivals-data"
import { useFestivals } from "@/hooks/use-festivals"
import { Loader2 } from "lucide-react"

export default function ExploreByMonthPage() {
  const [selectedMonth, setSelectedMonth] = useState<number | null>(null)
  const { festivals, loading, error } = useFestivals()

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center pt-20">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <span className="ml-2 text-lg font-medium text-muted-foreground">Loading festivals...</span>
      </div>
    )
  }

  if (error || !festivals) {
    return (
      <div className="flex min-h-screen items-center justify-center pt-20">
        <p className="text-lg font-medium text-destructive">Failed to load festivals.</p>
      </div>
    )
  }

  const monthFestivals = selectedMonth !== null
    ? festivals.filter((f) => f.month === selectedMonth + 1)
    : []

  return (
    <div className="pt-24 pb-16">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        {/* Header */}
        <div className="mb-10">
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
            <Calendar className="h-4 w-4" />
            <span>Explore</span>
          </div>
          <h1 className="font-serif text-3xl font-bold text-foreground lg:text-5xl text-balance">
            Explore by Month
          </h1>
          <p className="mt-3 max-w-2xl text-muted-foreground leading-relaxed">
            Find the perfect festival to attend based on when you want to travel. Select a month to see which celebrations are happening.
          </p>
        </div>

        {/* Month Grid */}
        <div className="mb-10 grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-6">
          {months.map((month, index) => {
            const count = festivals.filter((f) => f.month === index + 1).length
            const isSelected = selectedMonth === index

            return (
              <button
                key={month}
                onClick={() =>
                  setSelectedMonth(isSelected ? null : index)
                }
                className={`flex flex-col items-center rounded-xl border p-4 transition-all duration-200 ${
                  isSelected
                    ? "border-primary bg-primary/10 shadow-md"
                    : "border-border bg-card hover:border-primary/30 hover:shadow-sm"
                }`}
              >
                <span
                  className={`font-serif text-lg font-bold ${
                    isSelected ? "text-primary" : "text-foreground"
                  }`}
                >
                  {month.slice(0, 3)}
                </span>
                <span className="mt-1 text-xs text-muted-foreground">
                  {count} festival{count !== 1 ? "s" : ""}
                </span>
              </button>
            )
          })}
        </div>

        {/* Selected Month Results */}
        {selectedMonth !== null && (
          <div>
            <h2 className="mb-6 font-serif text-2xl font-bold text-foreground">
              Festivals in {months[selectedMonth]}
            </h2>

            {monthFestivals.length > 0 ? (
              <div className="flex flex-col gap-4">
                {monthFestivals.map((festival) => (
                  <Link
                    key={festival.id}
                    href={`/festival/${festival.id}`}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 sm:flex-row"
                  >
                    <div className="relative aspect-[16/10] sm:aspect-auto sm:w-64 shrink-0 overflow-hidden">
                      <Image
                        src={festival.image}
                        alt={festival.name}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        sizes="(max-width: 640px) 100vw, 256px"
                      />
                    </div>
                    <div className="flex flex-1 flex-col justify-center p-5">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary">
                          {festival.category}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {festival.country}
                        </span>
                      </div>
                      <h3 className="font-serif text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                        {festival.name}
                      </h3>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {festival.date}
                      </p>
                      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                        {festival.shortDescription}
                      </p>
                      <span className="mt-3 inline-flex items-center text-sm font-medium text-primary">
                        Learn more
                        <ChevronRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center rounded-2xl border border-border bg-card py-16 text-center">
                <Calendar className="h-12 w-12 text-muted-foreground/50" />
                <h3 className="mt-4 font-serif text-xl font-bold text-foreground">
                  No festivals in {months[selectedMonth]}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Try selecting a different month to discover celebrations.
                </p>
              </div>
            )}
          </div>
        )}

        {/* All months overview when nothing selected */}
        {selectedMonth === null && (
          <div>
            <h2 className="mb-6 font-serif text-2xl font-bold text-foreground">
              Year at a Glance
            </h2>
            <div className="flex flex-col gap-6">
              {months.map((month, index) => {
                const mFestivals = festivals.filter(
                  (f) => f.month === index + 1
                )
                if (mFestivals.length === 0) return null

                return (
                  <div key={month}>
                    <h3 className="mb-3 flex items-center gap-2 font-serif text-lg font-bold text-foreground">
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-sm font-bold text-primary">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      {month}
                    </h3>
                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                      {mFestivals.map((festival) => (
                        <Link
                          key={festival.id}
                          href={`/festival/${festival.id}`}
                          className="group flex items-center gap-4 rounded-xl border border-border bg-card p-4 shadow-sm transition-all hover:shadow-md hover:-translate-y-0.5"
                        >
                          <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg">
                            <Image
                              src={festival.image}
                              alt={festival.name}
                              fill
                              className="object-cover"
                              sizes="56px"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="font-serif font-bold text-foreground group-hover:text-primary transition-colors truncate">
                              {festival.name}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {festival.country} &middot; {festival.date}
                            </p>
                          </div>
                          <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground group-hover:text-primary transition-transform group-hover:translate-x-1" />
                        </Link>
                      ))}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
