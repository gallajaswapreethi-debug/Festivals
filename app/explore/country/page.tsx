import { Suspense } from "react"
import { ExploreCountryContent } from "@/components/explore-country-content"

export default function ExploreByCountryPage() {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center pt-24 pb-16 min-h-[60vh]">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
        </div>
      }
    >
      <ExploreCountryContent />
    </Suspense>
  )
}
