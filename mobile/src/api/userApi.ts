import { API_BASE_URL } from './config'

export interface UserProfile {
  id: number
  username: string
  nickname: string | null
  email: string
  avatarUrl: string | null
  reviewsCount: number
}

export async function getProfile(token: string): Promise<UserProfile> {
  const res = await fetch(`${API_BASE_URL}/users/me`, {
    headers: { Authorization: `Bearer ${token}` },
  })
  if (!res.ok) throw new Error(`Failed to load profile (${res.status})`)
  return res.json()
}

export async function updateProfile(
  token: string,
  data: { nickname: string; email: string },
): Promise<UserProfile> {
  const res = await fetch(`${API_BASE_URL}/users/me`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  })
  if (!res.ok) throw new Error(`Failed to update profile (${res.status})`)
  return res.json()
}

export async function uploadAvatar(token: string, uri: string): Promise<UserProfile> {
  const formData = new FormData()
  formData.append('file', {
    uri,
    type: 'image/jpeg',
    name: 'avatar.jpg',
  } as any)
  const res = await fetch(`${API_BASE_URL}/users/me/avatar`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
    body: formData,
  })
  if (!res.ok) throw new Error(`Failed to upload avatar (${res.status})`)
  return res.json()
}
