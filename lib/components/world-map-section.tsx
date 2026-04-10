"use client"

import Link from "next/link"
import { MapPin } from "lucide-react"

const mapCountries = [
  { name: "India", code: "IN", x: "68%", y: "48%", festivals: ["Diwali", "Holi"] },
  { name: "Brazil", code: "BR", x: "28%", y: "68%", festivals: ["Rio Carnival"] },
  { name: "Japan", code: "JP", x: "82%", y: "38%", festivals: ["Hanami"] },
  { name: "Germany", code: "DE", x: "50%", y: "30%", festivals: ["Oktoberfest"] },
  { name: "China", code: "CN", x: "75%", y: "38%", festivals: ["Chinese New Year"] },
  { name: "Spain", code: "ES", x: "46%", y: "35%", festivals: ["La Tomatina"] },
  { name: "United States", code: "US", x: "18%", y: "36%", festivals: ["Mardi Gras"] },
  { name: "Thailand", code: "TH", x: "76%", y: "50%", festivals: ["Songkran", "Yi Peng"] },
  { name: "Mexico", code: "MX", x: "15%", y: "44%", festivals: ["Dia de los Muertos"] },
]

export function WorldMapSection() {
  return (
    <section className="py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mb-10 text-center">
          <h2 className="font-serif text-3xl font-bold text-foreground lg:text-4xl text-balance">
            Explore Festivals Around the World
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-muted-foreground leading-relaxed">
            Click on any location to discover the vibrant festivals celebrated in that region.
          </p>
        </div>

        <div className="relative mx-auto aspect-[2/1] max-w-5xl rounded-2xl border border-border bg-muted/50 overflow-hidden">
          {/* Simplified world map background with SVG */}
          <svg
            viewBox="0 0 1000 500"
            className="absolute inset-0 h-full w-full opacity-20"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.5"
            className="absolute inset-0 h-full w-full text-muted-foreground/30"
          >
            {/* Simplified continent outlines */}
            {/* North America */}
            <path d="M120,120 Q150,80 200,100 Q250,90 280,120 Q300,100 280,160 Q260,180 240,200 Q220,220 200,240 Q180,220 160,200 Q140,180 130,160 Z" fill="currentColor" opacity="0.15" />
            {/* South America */}
            <path d="M220,260 Q250,250 270,280 Q290,320 280,360 Q270,390 250,400 Q230,390 220,370 Q200,340 210,300 Z" fill="currentColor" opacity="0.15" />
            {/* Europe */}
            <path d="M440,100 Q460,80 500,90 Q520,100 530,120 Q540,140 520,160 Q500,150 480,140 Q460,130 450,120 Z" fill="currentColor" opacity="0.15" />
            {/* Africa */}
            <path d="M460,180 Q490,170 520,190 Q540,220 550,260 Q540,300 520,330 Q500,340 480,330 Q460,300 450,260 Q440,220 450,190 Z" fill="currentColor" opacity="0.15" />
            {/* Asia */}
            <path d="M560,80 Q620,70 680,90 Q740,100 780,130 Q800,160 790,200 Q770,230 740,240 Q700,250 660,240 Q620,220 600,190 Q580,160 560,130 Q550,100 560,80 Z" fill="currentColor" opacity="0.15" />
            {/* Australia */}
            <path d="M760,320 Q800,310 830,330 Q850,350 840,380 Q820,390 790,380 Q770,360 760,340 Z" fill="currentColor" opacity="0.15" />
          </svg>

          {/* Interactive pins */}
          {mapCountries.map((country) => (
            <Link
              key={country.code}
              href={`/explore/country?country=${encodeURIComponent(country.name)}`}
              className="group absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: country.x, top: country.y }}
            >
              <div className="relative">
                <div className="absolute -inset-2 animate-ping rounded-full bg-primary/20 group-hover:bg-primary/30" />
                <MapPin className="h-6 w-6 text-primary drop-shadow-md transition-transform group-hover:scale-125 group-hover:text-secondary" />
                <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 whitespace-nowrap rounded-lg bg-card px-3 py-1.5 text-xs font-medium text-foreground shadow-lg border border-border opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                  <span className="font-semibold">{country.name}</span>
                  <br />
                  <span className="text-muted-foreground">{country.festivals.join(", ")}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
