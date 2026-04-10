const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001"

export async function fetchAllFestivals() {
  const res = await fetch(`${API_URL}/api/festivals`)
  if (!res.ok) {
    const text = await res.text().catch(() => '')
    throw new Error(`Failed to fetch festivals: ${res.status} ${res.statusText} - ${text}`)
  }
  return res.json()
}

export async function fetchFestivalByName(name: string) {
  const res = await fetch(`${API_URL}/api/festivals/${name}`)
  if (!res.ok) {
    const text = await res.text().catch(() => '')
    throw new Error(`Failed to fetch festival: ${res.status} ${res.statusText} - ${text}`)
  }
  return res.json()
}

export async function fetchCountries() {
  const res = await fetch(`${API_URL}/api/countries`)
  if (!res.ok) throw new Error("Failed to fetch countries")
  return res.json()
}

export async function fetchMonths(monthCode: number) {
  const res = await fetch(`${API_URL}/api/months/${monthCode}`)
  if (!res.ok) throw new Error("Failed to fetch festivals by month")
  return res.json()
}

export async function fetchCategories(category: string) {
  const res = await fetch(`${API_URL}/api/categories/${category}`)
  if (!res.ok) throw new Error("Failed to fetch festivals by category")
  return res.json()
}

export async function searchFestivals(term: string) {
  const res = await fetch(`${API_URL}/api/search?q=${encodeURIComponent(term)}`)
  if (!res.ok) throw new Error("Failed to search festivals")
  return res.json()
}
