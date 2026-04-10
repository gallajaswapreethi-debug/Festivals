"use client"

import { useState, useRef, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Search, X } from "lucide-react"
import Link from "next/link"
import { type Festival } from "@/lib/festivals-data"
import { searchFestivals as apiSearchFestivals } from "@/lib/api"

export function SearchBar({ className = "" }: { className?: string }) {
  const [query, setQuery] = useState("")
  const [results, setResults] = useState<Festival[]>([])
  const [isOpen, setIsOpen] = useState(false)
  const router = useRouter()
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  async function handleSearch(value: string) {
    setQuery(value)
    if (value.trim().length > 1) {
      try {
        const res = await apiSearchFestivals(value)
        setResults(res)
        setIsOpen(true)
      } catch (err) {
        console.error(err)
        setResults([])
      }
    } else {
      setResults([])
      setIsOpen(false)
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (query.trim()) {
      router.push(`/explore/country?search=${encodeURIComponent(query.trim())}`)
      setIsOpen(false)
    }
  }

  return (
    <div ref={ref} className={`relative ${className}`}>
      <form onSubmit={handleSubmit} className="relative">
        <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
        <input
          type="text"
          value={query}
          onChange={(e) => handleSearch(e.target.value)}
          placeholder="Search festivals by name, country, or month..."
          className="w-full rounded-xl border border-border bg-card py-3.5 pl-12 pr-12 text-foreground text-sm shadow-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
        />
        {query && (
          <button
            type="button"
            onClick={() => {
              setQuery("")
              setResults([])
              setIsOpen(false)
            }}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
          >
            <X className="h-4 w-4" />
            <span className="sr-only">Clear search</span>
          </button>
        )}
      </form>

      {isOpen && results.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-2 rounded-xl border border-border bg-card shadow-lg z-50 overflow-hidden max-h-80 overflow-y-auto">
          {results.map((festival) => (
            <Link
              key={festival.id}
              href={`/festival/${festival.id}`}
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-3 px-4 py-3 text-sm text-foreground hover:bg-muted transition-colors"
            >
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary text-xs font-bold">
                {festival.countryCode}
              </div>
              <div>
                <p className="font-medium">{festival.name}</p>
                <p className="text-xs text-muted-foreground">
                  {festival.country} &middot; {festival.date}
                </p>
              </div>
            </Link>
          ))}
        </div>
      )}

      {isOpen && query.trim().length > 1 && results.length === 0 && (
        <div className="absolute top-full left-0 right-0 mt-2 rounded-xl border border-border bg-card shadow-lg z-50 p-6 text-center">
          <p className="text-sm text-muted-foreground">
            No festivals found for &ldquo;{query}&rdquo;
          </p>
        </div>
      )}
    </div>
  )
}
