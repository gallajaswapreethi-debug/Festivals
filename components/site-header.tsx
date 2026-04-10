"use client"

import Link from "next/link"
import Image from "next/image"
import { useTheme } from "next-themes"
import { useState, useEffect } from "react"
import { Menu, X, Sun, Moon, Heart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useFavorites } from "@/components/favorites-provider"

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/explore/country", label: "Explore by Country" },
  { href: "/explore/month", label: "Explore by Month" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
]

export function SiteHeader() {
  const { theme, setTheme } = useTheme()
  const { favorites } = useFavorites()
  const [isOpen, setIsOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    setMounted(true)
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/95 backdrop-blur-md shadow-md border-b border-border"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 lg:px-8">
        <Link href="/" className="flex items-center gap-3 group">
          <Image
            src="/images/vit-ap-logo.png"
            alt="VIT-AP University"
            width={180}
            height={50}
            className={`h-10 w-auto object-contain transition-all ${scrolled ? "brightness-100" : "brightness-0 invert"} dark:brightness-0 dark:invert`}
            priority
          />
          <span className={`hidden sm:inline-block font-serif text-sm font-bold tracking-tight transition-colors border-l border-current pl-3 ${scrolled ? "text-foreground" : "text-primary-foreground"}`}>
            Festivals & World Traditions
          </span>
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-primary/10 hover:text-primary ${
                scrolled ? "text-foreground" : "text-primary-foreground"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <Link href="/favorites" className="relative">
            <Button
              variant="ghost"
              size="icon"
              className={`transition-colors ${scrolled ? "text-foreground hover:text-primary" : "text-primary-foreground hover:text-secondary"}`}
            >
              <Heart className="h-5 w-5" />
              {favorites.length > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
                  {favorites.length}
                </span>
              )}
              <span className="sr-only">Favorites</span>
            </Button>
          </Link>

          {mounted && (
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className={`transition-colors ${scrolled ? "text-foreground hover:text-primary" : "text-primary-foreground hover:text-secondary"}`}
            >
              {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
              <span className="sr-only">Toggle theme</span>
            </Button>
          )}

          <Button
            variant="ghost"
            size="icon"
            className={`lg:hidden transition-colors ${scrolled ? "text-foreground" : "text-primary-foreground"}`}
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            <span className="sr-only">Toggle menu</span>
          </Button>
        </div>
      </nav>

      {isOpen && (
        <div className="border-b border-border bg-background/95 backdrop-blur-md lg:hidden">
          <div className="flex flex-col gap-1 px-4 py-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="rounded-md px-3 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-primary/10 hover:text-primary"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}
