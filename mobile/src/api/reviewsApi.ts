import { API_BASE_URL } from './config'

export interface ReviewResult { averageRating: number; reviewsCount: number }

export async function submitReview(token: string, spotId: string, rating: number, comment: string): Promise<ReviewResult> {
  let response: Response
  try {
    response = await fetch(`${API_BASE_URL}/spots/${spotId}/reviews`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: JSON.stringify({ rating, comment: comment.trim() || null }),
    })
  } catch {
    throw new Error('Nie można połączyć się z serwerem.')
  }
  const payload = await response.json().catch(() => null)
  if (!response.ok) throw new Error(payload?.message ?? 'Nie udało się zapisać oceny.')
  return payload as ReviewResult
}
