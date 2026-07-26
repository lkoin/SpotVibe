import { API_BASE_URL } from './config'

interface ApiSpot {
  id: number
  name: string
  description: string
  category: string
  address: string
  city: string
  latitude: number
  longitude: number
  imageUrl: string
  rating: number
}

export interface MappedSpot {
  id: string
  name: string
  category: string
  distance: string
  rating: number
  image: any
  lat: number
  lng: number
}

function toRad(deg: number): number {
  return (deg * Math.PI) / 180
}

export function computeDistance(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number,
): number {
  const R = 6371
  const dLat = toRad(lat2 - lat1)
  const dLon = toRad(lon2 - lon1)
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2)
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  return R * c
}

export function formatDistance(km: number): string {
  if (km < 1) return `${Math.round(km * 1000)} m`
  return `${km.toFixed(1)} km`
}

export async function fetchSpots(
  userLat?: number | null,
  userLng?: number | null,
): Promise<MappedSpot[]> {
  const res = await fetch(`${API_BASE_URL}/spots`)

  if (!res.ok) {
    throw new Error(`Unable to load spots (${res.status})`)
  }

  const data: ApiSpot[] = await res.json()

  return data.map((s) => {
    let distance = ''
    if (userLat != null && userLng != null) {
      const km = computeDistance(
        userLat,
        userLng,
        s.latitude,
        s.longitude,
      )
      distance = formatDistance(km)
    }

    return {
      id: String(s.id),
      name: s.name,
      category: s.category,
      distance,
      rating: s.rating,
      image: { uri: s.imageUrl },
      lat: s.latitude,
      lng: s.longitude,
    }
  })
}
