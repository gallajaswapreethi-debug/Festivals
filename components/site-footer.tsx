import Link from "next/link"
import Image from "next/image"

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-3">
              <Image
                src="/images/vit-ap-logo.png"
                alt="VIT-AP University"
                width={160}
                height={44}
                className="h-9 w-auto object-contain dark:brightness-0 dark:invert"
              />
              <span className="font-serif text-sm font-bold text-foreground border-l border-border pl-3">
                Festivals & World Traditions
              </span>
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Discover and explore the rich tapestry of celebrations from every corner of the globe.
            </p>
          </div>
          <div>
            <h4 className="mb-3 text-sm font-semibold text-foreground">Navigate</h4>
            <ul className="flex flex-col gap-2 text-sm text-muted-foreground">
              <li><Link href="/" className="hover:text-primary transition-colors">Home</Link></li>
              <li><Link href="/explore/country" className="hover:text-primary transition-colors">Explore by Country</Link></li>
              <li><Link href="/explore/month" className="hover:text-primary transition-colors">Explore by Month</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="mb-3 text-sm font-semibold text-foreground">Categories</h4>
            <ul className="flex flex-col gap-2 text-sm text-muted-foreground">
              <li><Link href="/explore/country?category=Religious" className="hover:text-primary transition-colors">Religious</Link></li>
              <li><Link href="/explore/country?category=Cultural" className="hover:text-primary transition-colors">Cultural</Link></li>
              <li><Link href="/explore/country?category=Seasonal" className="hover:text-primary transition-colors">Seasonal</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="mb-3 text-sm font-semibold text-foreground">More</h4>
            <ul className="flex flex-col gap-2 text-sm text-muted-foreground">
              <li><Link href="/about" className="hover:text-primary transition-colors">About</Link></li>
              <li><Link href="/contact" className="hover:text-primary transition-colors">Contact</Link></li>
              <li><Link href="/favorites" className="hover:text-primary transition-colors">My Favorites</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-10 border-t border-border pt-6 text-center text-sm text-muted-foreground">
          <p>VIT-AP University &mdash; Built with care to celebrate the world&apos;s diverse cultures and traditions.</p>
        </div>
      </div>
    </footer>
  )
}
