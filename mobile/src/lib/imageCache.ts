import { Image } from 'react-native'

const prefetched = new Set<string>()

export async function cacheImage(remoteUrl: string): Promise<string> {
  if (!prefetched.has(remoteUrl)) {
    prefetched.add(remoteUrl)
    try {
      await Image.prefetch(remoteUrl)
    } catch {
      // silently fall back to remote URL
    }
  }
  return remoteUrl
}

export async function cacheSpotsImages(spots: { imageUrl: string }[]): Promise<Map<string, string>> {
  await Promise.allSettled(spots.map((s) => cacheImage(s.imageUrl)))
  const urlMap = new Map<string, string>()
  spots.forEach((s) => urlMap.set(s.imageUrl, s.imageUrl))
  return urlMap
}
