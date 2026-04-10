import { Globe, Users, BookOpen, Heart, MapPin, Sparkles } from "lucide-react"

const stats = [
  { label: "Festivals Documented", value: "11+", icon: Sparkles },
  { label: "Countries Covered", value: "9+", icon: MapPin },
  { label: "Cultural Traditions", value: "55+", icon: BookOpen },
  { label: "Monthly Visitors", value: "10K+", icon: Users },
]

const values = [
  {
    icon: Globe,
    title: "Cultural Preservation",
    description:
      "We believe in documenting and preserving the world's rich cultural heritage for future generations. Every festival tells a story that deserves to be shared.",
  },
  {
    icon: Users,
    title: "Global Community",
    description:
      "We bring together people from all backgrounds who share a passion for cultural discovery and understanding. Our platform fosters connection through celebration.",
  },
  {
    icon: Heart,
    title: "Authentic Representation",
    description:
      "We work to present festivals and traditions with respect and accuracy, honoring the communities that celebrate them and the meanings they hold.",
  },
  {
    icon: BookOpen,
    title: "Educational Impact",
    description:
      "We aim to educate and inspire curiosity about different cultures, helping people understand the history and significance behind each celebration.",
  },
]

export default function AboutPage() {
  return (
    <div className="pt-24 pb-16">
      {/* Hero */}
      <section className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="mb-16 max-w-3xl">
          <span className="inline-block rounded-full bg-primary/10 px-4 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
            About Us
          </span>
          <h1 className="mt-4 font-serif text-4xl font-bold text-foreground lg:text-6xl text-balance">
            Celebrating the World&apos;s Most Vibrant Traditions
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            Festivals & World Traditions is a curated guide to the most
            fascinating celebrations on Earth. We explore the history, meaning,
            and beauty behind festivals that bring communities together and keep
            cultural traditions alive.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-muted/30 py-16">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col items-center rounded-2xl border border-border bg-card p-6 text-center shadow-sm"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <stat.icon className="h-6 w-6" />
                </div>
                <span className="mt-4 font-serif text-3xl font-bold text-foreground">
                  {stat.value}
                </span>
                <span className="mt-1 text-sm text-muted-foreground">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-block rounded-full bg-accent/10 px-4 py-1 text-xs font-semibold uppercase tracking-wider text-accent">
              Our Mission
            </span>
            <h2 className="mt-4 font-serif text-3xl font-bold text-foreground lg:text-4xl text-balance">
              Bridging Cultures Through Celebration
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              Our mission is to create the most comprehensive and beautiful
              resource for world festivals and cultural traditions. We believe
              that understanding how different cultures celebrate is one of the
              most powerful ways to build empathy, curiosity, and connection
              across borders.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              From the lantern-lit skies of Chiang Mai to the colorful streets
              of Rio de Janeiro, each festival is a window into the values,
              history, and spirit of a people. We document these celebrations so
              that anyone, anywhere, can experience their wonder.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-muted/30 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="mb-10 text-center">
            <span className="inline-block rounded-full bg-secondary/20 px-4 py-1 text-xs font-semibold uppercase tracking-wider text-secondary-foreground">
              Our Values
            </span>
            <h2 className="mt-4 font-serif text-3xl font-bold text-foreground lg:text-4xl">
              What Guides Us
            </h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            {values.map((value) => (
              <div
                key={value.title}
                className="rounded-2xl border border-border bg-card p-8 shadow-sm transition-all duration-300 hover:shadow-md hover:-translate-y-0.5"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <value.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 font-serif text-xl font-bold text-foreground">
                  {value.title}
                </h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
