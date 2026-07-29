import AsyncStorage from '@react-native-async-storage/async-storage'

const REVIEW_HISTORY_KEY = '@spotvibe:review-history'

export type LocalReview = {
  spotId: string
  spotName: string
  rating: number
  comment: string
  updatedAt: string
}

export async function saveLocalReview(review: LocalReview) {
  const existing = await getLocalReviews()
  const next = [review, ...existing.filter((item) => item.spotId !== review.spotId)].slice(0, 50)
  await AsyncStorage.setItem(REVIEW_HISTORY_KEY, JSON.stringify(next))
}

export async function getLocalReviews(): Promise<LocalReview[]> {
  const stored = await AsyncStorage.getItem(REVIEW_HISTORY_KEY)
  if (!stored) return []
  try {
    const parsed = JSON.parse(stored) as LocalReview[]
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}
